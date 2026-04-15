import { Injectable } from '@nestjs/common';

import { ReportDefinition, ReportFormat } from '../report.types';
import { ReportArtifactService } from './report-artifact.service';
import { ReportRendererService } from './report-renderer.service';
import { ReportRunsStore } from './report-runs.store';

@Injectable()
export class ReportExecutorService {
  constructor(
    private readonly runsStore: ReportRunsStore,
    private readonly artifactService: ReportArtifactService,
    private readonly renderer: ReportRendererService,
  ) {}

  // Оркестрирует один запуск целиком: строит документ, рендерит файл, сохраняет его и обновляет статус.
  async execute(runId: string, report: ReportDefinition, format: ReportFormat) {
    this.runsStore.markRunning(runId);

    try {
      await new Promise((resolve) => setTimeout(resolve, 500));

      const document = await report.build();
      const artifact = await this.renderer.render(document, format);
      const savedArtifact = await this.artifactService.saveArtifact(
        report.id,
        runId,
        artifact,
      );

      this.runsStore.markCompleted(runId, {
        sourceSummary: document.sourceSummary,
        ...savedArtifact,
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Неизвестная ошибка генерации отчёта';
      this.runsStore.markFailed(runId, message);
    }
  }
}
