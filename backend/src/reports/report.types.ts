export type ReportFormat = 'xlsx' | 'pdf';
export type RunStatus = 'queued' | 'running' | 'completed' | 'failed';

export interface SourceDescriptor {
  id: string;
  kind: 'db' | 'file' | 'api';
  description: string;
}

export interface SummaryMetric {
  label: string;
  value: string;
}

export interface TableSection {
  title: string;
  columns: string[];
  rows: string[][];
}

export interface ChartPoint {
  label: string;
  value: number;
}

export interface ChartSection {
  title: string;
  points: ChartPoint[];
}

export interface ReportDocument {
  title: string;
  subtitle: string;
  generatedAt: string;
  summaryMetrics: SummaryMetric[];
  tables: TableSection[];
  charts: ChartSection[];
  notes: string[];
  sourceSummary: string[];
}

export interface ReportDefinition {
  id: string;
  name: string;
  description: string;
  supportedFormats: ReportFormat[];
  sources: SourceDescriptor[];
  build: () => Promise<ReportDocument>;
}

export interface ReportRun {
  id: string;
  reportId: string;
  reportName: string;
  format: ReportFormat;
  status: RunStatus;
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

export interface RenderedArtifact {
  buffer: Buffer;
  contentType: string;
  extension: ReportFormat;
}
