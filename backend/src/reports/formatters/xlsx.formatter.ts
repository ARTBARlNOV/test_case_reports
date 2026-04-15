import { Injectable } from '@nestjs/common';
import ExcelJS from 'exceljs';

import { RenderedArtifact, ReportDocument } from '../report.types';

@Injectable()
// Превращает нормализованный документ отчёта в таблицу, не смешивая это с логикой конкретного отчёта.
export class XlsxFormatter {
  async render(document: ReportDocument): Promise<RenderedArtifact> {
    const workbook = new ExcelJS.Workbook();
    const summarySheet = workbook.addWorksheet('Summary');

    summarySheet.addRow([document.title]);
    summarySheet.addRow([document.subtitle]);
    summarySheet.addRow(['Generated at', document.generatedAt]);
    summarySheet.addRow([]);
    summarySheet.addRow(['Metric', 'Value']);

    document.summaryMetrics.forEach((metric) => {
      summarySheet.addRow([metric.label, metric.value]);
    });

    document.charts.forEach((chart) => {
      summarySheet.addRow([]);
      summarySheet.addRow([chart.title]);
      summarySheet.addRow(['Label', 'Value']);
      chart.points.forEach((point) => {
        summarySheet.addRow([point.label, point.value]);
      });
    });

    document.notes.forEach((note, index) => {
      if (index === 0) {
        summarySheet.addRow([]);
        summarySheet.addRow(['Notes']);
      }
      summarySheet.addRow([note]);
    });

    document.tables.forEach((table) => {
      const worksheet = workbook.addWorksheet(table.title.slice(0, 30));
      worksheet.addRow(table.columns);
      table.rows.forEach((row) => worksheet.addRow(row));
      worksheet.columns.forEach((column) => {
        column.width = 20;
      });
    });

    summarySheet.columns = [{ width: 32 }, { width: 28 }];
    const buffer = await workbook.xlsx.writeBuffer();

    return {
      buffer: Buffer.isBuffer(buffer) ? buffer : Buffer.from(buffer),
      contentType:
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      extension: 'xlsx',
    };
  }
}
