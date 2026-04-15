import { useEffect, useState } from 'react';

import { reportPlatformApi } from '../api/report-platform.api';
import { ReportRun } from '../types';

const POLL_MS = 2500;

// Для прототипа polling достаточно, потому что запуски короткоживущие и полностью управляются сервером.
export function useRuns(onError?: (message: string) => void) {
  const [runs, setRuns] = useState<ReportRun[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const loadRuns = async () => {
    setIsLoading(true);
    try {
      const payload = await reportPlatformApi.getRuns();
      setRuns(payload.runs);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadRuns().catch((error) => {
      onError?.(error instanceof Error ? error.message : 'Не удалось загрузить запуски');
    });

    const intervalId = window.setInterval(() => {
      void loadRuns().catch((error) => {
        onError?.(error instanceof Error ? error.message : 'Не удалось обновить запуски');
      });
    }, POLL_MS);

    return () => window.clearInterval(intervalId);
  }, [onError]);

  return {
    runs,
    isLoading,
    loadRuns,
  };
}
