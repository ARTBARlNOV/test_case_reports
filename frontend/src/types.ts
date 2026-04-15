export interface SourceDescriptor {
  id: string;
  kind: 'db' | 'file' | 'api';
  description: string;
}

export interface ReportDefinition {
  id: string;
  name: string;
  description: string;
  supportedFormats: Array<'xlsx' | 'pdf'>;
  sources: SourceDescriptor[];
}

export interface ReportRun {
  id: string;
  reportId: string;
  reportName: string;
  format: 'xlsx' | 'pdf';
  status: 'queued' | 'running' | 'completed' | 'failed';
  requestedAt: string;
  startedAt: string | null;
  finishedAt: string | null;
  sourceSummary: string[];
  fileName: string | null;
  filePath: string | null;
  contentType: string | null;
  sizeBytes: number | null;
  error: string | null;
}
