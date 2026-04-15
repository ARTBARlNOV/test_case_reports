import { Injectable } from '@nestjs/common';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export interface CustomerHealthRow {
  region: string;
  nps: number;
  churnRiskPct: number;
  dominantTheme: string;
}

@Injectable()
// Прототипная заглушка файловой выгрузки или кешированного payload из внешней аналитической системы.
export class CustomerHealthFileSource {
  readonly descriptor = {
    id: 'customer-health-file',
    kind: 'file' as const,
    description:
      'Prototype file export representing a batch produced by an external analytics provider.',
  };

  async fetchHealth() {
    const payload = await readFile(join(process.cwd(), 'data', 'customer-health.json'), 'utf-8');
    const parsed = JSON.parse(payload) as { regions: CustomerHealthRow[] };
    return parsed.regions;
  }
}
