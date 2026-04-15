import { Controller, Get, NotFoundException, Param, Post, Body, Res, StreamableFile } from '@nestjs/common';
import { createReadStream } from 'node:fs';
import { Response } from 'express';

import { CreateRunDto } from './dto/create-run.dto';
import { ReportsService } from './reports.service';

@Controller('api')
// Держит HTTP-логику отдельно от пайплайна генерации отчётов.
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @Get('health')
  getHealth() {
    return { status: 'ok' };
  }

  @Get('reports')
  getReports() {
    return {
      reports: this.reportsService.listReports(),
    };
  }

  @Get('runs')
  getRuns() {
    return {
      runs: this.reportsService.listRuns(),
    };
  }

  @Get('runs/:id')
  getRun(@Param('id') id: string) {
    return {
      run: this.reportsService.getRun(id),
    };
  }

  @Post('runs')
  createRun(@Body() body: CreateRunDto) {
    return {
      run: this.reportsService.createRun({
        reportId: body.reportId,
        format: body.format,
      }),
    };
  }

  @Get('runs/:id/download')
  async downloadRun(@Param('id') id: string, @Res({ passthrough: true }) response: Response) {
    let run;
    try {
      run = this.reportsService.readArtifact(id);
    } catch {
      throw new NotFoundException(`Запуск ${id} ещё не готов для скачивания`);
    }

    if (!run.filePath || !run.fileName || !run.contentType) {
      throw new NotFoundException(`Запуск ${id} ещё не готов для скачивания`);
    }

    response.setHeader('Content-Type', run.contentType);
    response.setHeader('Content-Disposition', `attachment; filename="${run.fileName}"`);

    return new StreamableFile(createReadStream(run.filePath));
  }
}
