import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';

import { ReportFormat, ReportRun } from '../report.types';
import { nowIso } from '../utils';

@Injectable()
// Единое место для управления жизненным циклом запуска в рамках прототипа.
export class ReportRunsStore {
  private readonly runs = new Map<string, ReportRun>();

  list() {
    return [...this.runs.values()].sort((left, right) =>
      right.requestedAt.localeCompare(left.requestedAt),
    );
  }

  get(runId: string) {
    const run = this.runs.get(runId);
    if (!run) {
      throw new NotFoundException(`Запуск ${runId} не найден`);
    }
    return run;
  }

  create(input: { reportId: string; reportName: string; format: ReportFormat }) {
    const run: ReportRun = {
      id: randomUUID(),
      reportId: input.reportId,
      reportName: input.reportName,
      format: input.format,
      status: 'queued',
      requestedAt: nowIso(),
      startedAt: null,
      finishedAt: null,
      sourceSummary: [],
      fileName: null,
      filePath: null,
      contentType: null,
      sizeBytes: null,
      error: null,
    };

    this.runs.set(run.id, run);
    return run;
  }

  markRunning(runId: string) {
    const run = this.get(runId);
    run.status = 'running';
    run.startedAt = nowIso();
    run.error = null;
    return run;
  }

  markCompleted(
    runId: string,
    result: {
      sourceSummary: string[];
      fileName: string;
      filePath: string;
      contentType: string;
      sizeBytes: number;
    },
  ) {
    const run = this.get(runId);
    run.status = 'completed';
    run.finishedAt = nowIso();
    run.sourceSummary = result.sourceSummary;
    run.fileName = result.fileName;
    run.filePath = result.filePath;
    run.contentType = result.contentType;
    run.sizeBytes = result.sizeBytes;
    return run;
  }

  markFailed(runId: string, errorMessage: string) {
    const run = this.get(runId);
    run.status = 'failed';
    run.finishedAt = nowIso();
    run.error = errorMessage;
    return run;
  }
}
