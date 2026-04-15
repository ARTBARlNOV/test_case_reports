import { Injectable } from '@nestjs/common';

import { CustomerHealthFileSource } from './sources/customer-health-file.source';
import { OperationalDbSource } from './sources/operational-db.source';
import { ReportDefinition } from './report.types';
import { formatCurrency, formatInteger, nowIso } from './utils';

@Injectable()
export class ReportRegistryService {
  constructor(
    private readonly operationalDbSource: OperationalDbSource,
    private readonly customerHealthFileSource: CustomerHealthFileSource,
  ) {}

  getAll() {
    const reports = this.buildReports();
    return reports;
  }

  getById(id: string) {
    return this.buildReports().find((report) => report.id === id);
  }

  // Реестр — это точка расширения платформы: новый отчёт добавляется записью в registry, а не новым endpoint.
  private buildReports(): ReportDefinition[] {
    return [
      {
        id: 'revenue-operations-snapshot',
        name: 'Снимок выручки по операциям',
        description:
          'Разбивка выручки по регионам и сегментам. Показывает базовый сценарий отчёта на данных из БД.',
        supportedFormats: ['xlsx', 'pdf'],
        sources: [this.operationalDbSource.descriptor],
        build: async () => {
          const orders = await this.operationalDbSource.fetchOrders();
          const grouped = new Map<string, { region: string; segment: string; orders: number; revenue: number }>();
          const regionTotals = new Map<string, number>();

          for (const order of orders) {
            const key = `${order.region}:${order.segment}`;
            const current = grouped.get(key) ?? {
              region: order.region,
              segment: order.segment,
              orders: 0,
              revenue: 0,
            };
            current.orders += 1;
            current.revenue += order.amount;
            grouped.set(key, current);

            regionTotals.set(order.region, (regionTotals.get(order.region) ?? 0) + order.amount);
          }

          const rows = [...grouped.values()].sort((left, right) => right.revenue - left.revenue);
          const totalRevenue = rows.reduce((sum, row) => sum + row.revenue, 0);
          const totalOrders = rows.reduce((sum, row) => sum + row.orders, 0);

          return {
            title: 'Revenue Operations Snapshot',
            subtitle:
              'Prototype report built from the operational data source abstraction',
            generatedAt: nowIso(),
            summaryMetrics: [
              { label: 'Total revenue', value: formatCurrency(totalRevenue) },
              { label: 'Total orders', value: formatInteger(totalOrders) },
              {
                label: 'Average order value',
                value: formatCurrency(totalRevenue / Math.max(totalOrders, 1)),
              },
            ],
            tables: [
              {
                title: 'Revenue by region and segment',
                columns: ['Region', 'Segment', 'Orders', 'Revenue'],
                rows: rows.map((row) => [
                  row.region,
                  row.segment,
                  formatInteger(row.orders),
                  formatCurrency(row.revenue),
                ]),
              },
            ],
            charts: [
              {
                title: 'Revenue by region',
                points: [...regionTotals.entries()].map(([label, value]) => ({
                  label,
                  value,
                })),
              },
            ],
            notes: [
              'The report builder depends on a source adapter, not on Nest controllers or HTTP.',
              'Switching the prototype adapter to a real database should not change the orchestration layer.',
            ],
            sourceSummary: [`db:${this.operationalDbSource.descriptor.id}`],
          };
        },
      },
      {
        id: 'customer-health-pulse',
        name: 'Пульс здоровья клиентов',
        description:
          'Объединяет операционные данные и файловую выгрузку аналитики, чтобы показать работу с разными источниками.',
        supportedFormats: ['pdf', 'xlsx'],
        sources: [this.operationalDbSource.descriptor, this.customerHealthFileSource.descriptor],
        build: async () => {
          const [orders, healthRows] = await Promise.all([
            this.operationalDbSource.fetchOrders(),
            this.customerHealthFileSource.fetchHealth(),
          ]);

          const orderTotalsByRegion = new Map<string, { revenue: number; customers: Set<string> }>();
          orders.forEach((order) => {
            const current = orderTotalsByRegion.get(order.region) ?? {
              revenue: 0,
              customers: new Set<string>(),
            };
            current.revenue += order.amount;
            current.customers.add(order.customer);
            orderTotalsByRegion.set(order.region, current);
          });

          const mergedRows = healthRows.map((row) => {
            const regionOperational = orderTotalsByRegion.get(row.region);
            return {
              region: row.region,
              customerCount: regionOperational?.customers.size ?? 0,
              revenue: regionOperational?.revenue ?? 0,
              nps: row.nps,
              churnRiskPct: row.churnRiskPct,
              dominantTheme: row.dominantTheme,
            };
          });

          const weightedNps = mergedRows.reduce(
            (sum, row) => sum + row.nps * Math.max(row.customerCount, 1),
            0,
          );
          const customersTracked = mergedRows.reduce((sum, row) => sum + row.customerCount, 0);
          const hotspots = mergedRows
            .filter((row) => row.churnRiskPct >= 20)
            .map((row) => row.region)
            .join(', ');

          return {
            title: 'Customer Health Pulse',
            subtitle:
              'Prototype report built from a DB-style source plus a file export source',
            generatedAt: nowIso(),
            summaryMetrics: [
              { label: 'Tracked customers', value: formatInteger(customersTracked) },
              {
                label: 'Weighted NPS',
                value: (weightedNps / Math.max(customersTracked, 1)).toFixed(1),
              },
              { label: 'High-risk regions', value: hotspots || 'None' },
            ],
            tables: [
              {
                title: 'Regional health view',
                columns: ['Region', 'Customers', 'Revenue', 'NPS', 'Churn risk', 'Theme'],
                rows: mergedRows.map((row) => [
                  row.region,
                  formatInteger(row.customerCount),
                  formatCurrency(row.revenue),
                  row.nps.toFixed(0),
                  `${row.churnRiskPct}%`,
                  row.dominantTheme,
                ]),
              },
            ],
            charts: [
              {
                title: 'NPS by region',
                points: mergedRows.map((row) => ({ label: row.region, value: row.nps })),
              },
            ],
            notes: [
              'The second report demonstrates that one report can merge several source adapters.',
              'The same registry contract can later support APIs, files, warehouses, or internal services.',
            ],
            sourceSummary: [
              `db:${this.operationalDbSource.descriptor.id}`,
              `file:${this.customerHealthFileSource.descriptor.id}`,
            ],
          };
        },
      },
    ];
  }
}
