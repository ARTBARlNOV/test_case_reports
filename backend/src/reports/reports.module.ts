import { Module } from '@nestjs/common';

import { PdfFormatter } from './formatters/pdf.formatter';
import { XlsxFormatter } from './formatters/xlsx.formatter';
import { ReportRegistryService } from './report-registry.service';
import { ReportsController } from './reports.controller';
import { ReportsService } from './reports.service';
import { RunQueueService } from './run-queue.service';
import { ReportArtifactService } from './services/report-artifact.service';
import { ReportExecutorService } from './services/report-executor.service';
import { ReportRendererService } from './services/report-renderer.service';
import { ReportRunsStore } from './services/report-runs.store';
import { CustomerHealthFileSource } from './sources/customer-health-file.source';
import { OperationalDbSource } from './sources/operational-db.source';

@Module({
  controllers: [ReportsController],
  providers: [
    ReportsService,
    ReportRegistryService,
    RunQueueService,
    ReportRunsStore,
    ReportArtifactService,
    ReportRendererService,
    ReportExecutorService,
    XlsxFormatter,
    PdfFormatter,
    OperationalDbSource,
    CustomerHealthFileSource,
  ],
})
export class ReportsModule {}
