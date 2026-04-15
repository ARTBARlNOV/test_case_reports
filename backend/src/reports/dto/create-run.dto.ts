import { ReportFormat } from '../report.types';

export interface CreateRunDto {
  reportId?: string;
  format?: ReportFormat;
}
