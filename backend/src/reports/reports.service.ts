import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { ReportRegistryService } from './report-registry.service';
import { ReportFormat } from './report.types';
import { RunQueueService } from './run-queue.service';
import { ReportExecutorService } from './services/report-executor.service';
import { ReportRunsStore } from './services/report-runs.store';

@Injectable()
// Тонкий фасад use-case уровня: валидирует запрос, создаёт запуск и передаёт выполнение в очередь.
export class ReportsService {
  constructor(
    private readonly registry: ReportRegistryService,
    private readonly queue: RunQueueService,
    private readonly runsStore: ReportRunsStore,
    private readonly executor: ReportExecutorService,
  ) {}

  listReports() {
    return this.registry.getAll().map((report) => ({
      id: report.id,
      name: report.name,
      description: report.description,
      supportedFormats: report.supportedFormats,
      sources: report.sources,
    }));
  }

  listRuns() {
    return this.runsStore.list();
  }

  getRun(id: string) {
    return this.runsStore.get(id);
  }

  createRun(input: { reportId?: string; format?: ReportFormat }) {
    const report = this.registry.getById(input.reportId ?? '');
    if (!report) {
      throw new NotFoundException(`Отчёт ${input.reportId} не найден`);
    }

    const format = input.format;
    if (!format || !report.supportedFormats.includes(format)) {
      throw new BadRequestException(
        `Формат ${format ?? 'undefined'} недоступен для отчёта ${report.id}`,
      );
    }

    const run = this.runsStore.create({
      reportId: report.id,
      reportName: report.name,
      format,
    });

    this.queue.enqueue(() => this.executor.execute(run.id, report, format));
    return run;
  }

  readArtifact(runId: string) {
    const run = this.runsStore.get(runId);
    if (run.status !== 'completed' || !run.filePath) {
      throw new NotFoundException(`Запуск ${runId} ещё не готов для скачивания`);
    }
    return run;
  }
}
