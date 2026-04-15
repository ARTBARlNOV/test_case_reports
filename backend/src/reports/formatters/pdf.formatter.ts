import { Injectable } from '@nestjs/common';
import PDFDocument from 'pdfkit';

import { ChartSection, RenderedArtifact, ReportDocument } from '../report.types';

@Injectable()
// Держит PDF-генерацию общей, чтобы один renderer можно было использовать для разных отчётов.
export class PdfFormatter {
  async render(document: ReportDocument): Promise<RenderedArtifact> {
    const pdf = new PDFDocument({
      size: 'A4',
      margin: 48,
    });

    const chunks: Buffer[] = [];
    pdf.on('data', (chunk) => chunks.push(Buffer.from(chunk)));

    pdf.fontSize(24).fillColor('#0f172a').text(document.title);
    pdf.moveDown(0.25);
    pdf.fontSize(11).fillColor('#475569').text(document.subtitle);
    pdf.moveDown(0.25);
    pdf.fontSize(10).fillColor('#64748b').text(`Generated at: ${document.generatedAt}`);
    pdf.moveDown(1);

    pdf.fontSize(14).fillColor('#0f172a').text('Summary');
    pdf.moveDown(0.4);
    document.summaryMetrics.forEach((metric) => {
      pdf.fontSize(12).fillColor('#0f172a').text(`${metric.label}: `, { continued: true });
      pdf.font('Helvetica-Bold').text(metric.value);
      pdf.font('Helvetica');
    });
    pdf.moveDown(0.8);

    document.charts.forEach((chart) => {
      this.drawBarChart(pdf, chart);
      pdf.moveDown(1);
    });

    document.tables.forEach((table) => {
      pdf.fontSize(14).fillColor('#0f172a').text(table.title);
      pdf.moveDown(0.3);
      pdf.fontSize(10).fillColor('#475569').text(table.columns.join(' | '));
      table.rows.slice(0, 8).forEach((row) => {
        pdf.fontSize(10).fillColor('#0f172a').text(row.join(' | '));
      });
      if (table.rows.length > 8) {
        pdf.fillColor('#64748b').text(`... ${table.rows.length - 8} more rows available in XLSX export`);
      }
      pdf.moveDown(0.8);
    });

    pdf.fontSize(12).fillColor('#0f172a').text('Notes');
    document.notes.forEach((note) => {
      pdf.fontSize(10).fillColor('#475569').text(`- ${note}`);
    });

    pdf.end();

    return await new Promise<RenderedArtifact>((resolve) => {
      pdf.on('end', () => {
        resolve({
          buffer: Buffer.concat(chunks),
          contentType: 'application/pdf',
          extension: 'pdf',
        });
      });
    });
  }

  private drawBarChart(pdf: InstanceType<typeof PDFDocument>, chart: ChartSection) {
    const maxValue = Math.max(...chart.points.map((point) => point.value), 1);

    pdf.fontSize(14).fillColor('#0f172a').text(chart.title);
    pdf.moveDown(0.35);

    chart.points.forEach((point) => {
      const startX = pdf.x;
      const labelY = pdf.y;

      pdf.fontSize(10).fillColor('#334155').text(point.label, startX, labelY, { width: 110 });
      const barX = startX + 120;
      const barWidth = Math.max(24, (point.value / maxValue) * 240);
      const barHeight = 12;

      pdf
        .roundedRect(barX, labelY + 2, barWidth, barHeight, 6)
        .fill('#0f766e')
        .fillColor('#0f172a');

      pdf
        .fontSize(10)
        .text(point.value.toFixed(0), barX + barWidth + 12, labelY, { width: 40 });

      pdf.y = labelY + 20;
    });
  }
}
