import { useEffect, useState } from 'react';

import { reportPlatformApi } from '../api/report-platform.api';
import { ReportDefinition } from '../types';

// Отвечает за загрузку и обновление списка доступных отчётов.
export function useReports(onError?: (message: string) => void) {
  const [reports, setReports] = useState<ReportDefinition[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const loadReports = async () => {
    setIsLoading(true);
    try {
      const payload = await reportPlatformApi.getReports();
      setReports(payload.reports);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadReports().catch((error) => {
      onError?.(error instanceof Error ? error.message : 'Не удалось загрузить отчёты');
    });
  }, [onError]);

  return {
    reports,
    isLoading,
    loadReports,
  };
}
