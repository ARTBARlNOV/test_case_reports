import { Injectable } from '@nestjs/common';

export interface OperationalOrder {
  id: string;
  customer: string;
  region: string;
  segment: 'Enterprise' | 'Mid-market' | 'SMB';
  amount: number;
  channel: 'Direct' | 'Partner' | 'Self-serve';
}

@Injectable()
// Прототипная заглушка адаптера к операционной базе данных.
export class OperationalDbSource {
  readonly descriptor = {
    id: 'operational-orders',
    kind: 'db' as const,
    description:
      'Prototype operational DB source. In production this adapter would query Postgres, ClickHouse, or a warehouse.',
  };

  private readonly orders: OperationalOrder[] = [
    { id: 'ord-1001', customer: 'Northwind Foods', region: 'North America', segment: 'Enterprise', amount: 34000, channel: 'Direct' },
    { id: 'ord-1002', customer: 'Northwind Foods', region: 'North America', segment: 'Enterprise', amount: 12000, channel: 'Self-serve' },
    { id: 'ord-1003', customer: 'Solaris Retail', region: 'Europe', segment: 'Mid-market', amount: 18000, channel: 'Partner' },
    { id: 'ord-1004', customer: 'Pacific Clinics', region: 'Asia', segment: 'Enterprise', amount: 26000, channel: 'Direct' },
    { id: 'ord-1005', customer: 'Cobalt Logistics', region: 'Europe', segment: 'SMB', amount: 7000, channel: 'Self-serve' },
    { id: 'ord-1006', customer: 'Metro Homes', region: 'North America', segment: 'Mid-market', amount: 15000, channel: 'Partner' },
    { id: 'ord-1007', customer: 'Delta Mobility', region: 'Asia', segment: 'SMB', amount: 6500, channel: 'Self-serve' },
    { id: 'ord-1008', customer: 'Pacific Clinics', region: 'Asia', segment: 'Enterprise', amount: 14500, channel: 'Partner' },
  ];

  async fetchOrders() {
    return this.orders;
  }
}
