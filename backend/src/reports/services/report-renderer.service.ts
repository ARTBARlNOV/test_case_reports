import { Injectable } from '@nestjs/common';

import { PdfFormatter } from '../formatters/pdf.formatter';
import { XlsxFormatter } from '../formatters/xlsx.formatter';
import { RenderedArtifact, ReportDocument, ReportFormat } from '../report.types';

@Injectable()
// Небольшой слой выбора между конкретными formatter'ами, чтобы execution-код не зависел от их реализации.
export class ReportRendererService {
  constructor(
    private readonly xlsxFormatter: XlsxFormatter,
    private readonly pdfFormatter: PdfFormatter,
  ) {}

  render(document: ReportDocument, format: ReportFormat): Promise<RenderedArtifact> {
    if (format === 'xlsx') {
      return this.xlsxFormatter.render(document);
    }

    return this.pdfFormatter.render(document);
  }
}
