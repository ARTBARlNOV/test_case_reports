import { useState } from 'react';

import { reportPlatformApi } from '../api/report-platform.api';

// Хранит pending-state на уровне конкретной кнопки, чтобы было видно, какой запуск сейчас ставится в очередь.
export function useRunCreation() {
  const [busyKey, setBusyKey] = useState<string | null>(null);

  const createRun = async (input: {
    reportId: string;
    format: 'xlsx' | 'pdf';
  }) => {
    const key = `${input.reportId}:${input.format}`;
    setBusyKey(key);

    try {
      return await reportPlatformApi.createRun(input);
    } finally {
      setBusyKey(null);
    }
  };

  return {
    busyKey,
    createRun,
  };
}
