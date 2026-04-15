import { Injectable, OnModuleInit } from '@nestjs/common';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

import { RenderedArtifact } from '../report.types';

@Injectable()
// Сохраняет сгенерированные файлы и возвращает метаданные, которые потом прикрепляются к запуску.
export class ReportArtifactService implements OnModuleInit {
  private readonly storageRoot = join(process.cwd(), 'storage', 'reports');

  async onModuleInit() {
    await mkdir(this.storageRoot, { recursive: true });
  }

  async saveArtifact(reportId: string, runId: string, artifact: RenderedArtifact) {
    const fileName = `${reportId}-${runId}.${artifact.extension}`;
    const filePath = join(this.storageRoot, fileName);

    await writeFile(filePath, artifact.buffer);

    return {
      fileName,
      filePath,
      contentType: artifact.contentType,
      sizeBytes: artifact.buffer.byteLength,
    };
  }
}
