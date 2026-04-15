import { useState } from 'react';

import { useReports } from '../../hooks/useReports';
import { useRunCreation } from '../../hooks/useRunCreation';
import { useRuns } from '../../hooks/useRuns';

// Собирает feature-level hooks в одну модель экрана, чтобы view-компоненты оставались презентационными.
export function useReportPlatform() {
  const [message, setMessage] = useState<string | null>(null);
  const { reports, isLoading: reportsLoading, loadReports } = useReports(setMessage);
  const { runs, isLoading: runsLoading, loadRuns } = useRuns(setMessage);
  const { busyKey, createRun } = useRunCreation();

  const activeRuns = runs.filter(
    (run) => run.status === 'queued' || run.status === 'running',
  ).length;

  const queueRun = async (reportId: string, format: 'xlsx' | 'pdf') => {
    try {
      await createRun({ reportId, format });
      setMessage(`Отчёт поставлен в очередь на генерацию в формате ${format.toUpperCase()}.`);
      await loadRuns();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Не удалось поставить отчёт в очередь');
    }
  };

  const refreshReports = () => {
    void loadReports().catch((error) => {
      setMessage(error instanceof Error ? error.message : 'Не удалось обновить список отчётов');
    });
  };

  const refreshRuns = () => {
    void loadRuns().catch((error) => {
      setMessage(error instanceof Error ? error.message : 'Не удалось обновить список запусков');
    });
  };

  return {
    reports,
    runs,
    reportsLoading,
    runsLoading,
    busyKey,
    message,
    activeRuns,
    queueRun: (reportId: string, format: 'xlsx' | 'pdf') =>
      void queueRun(reportId, format),
    refreshReports,
    refreshRuns,
  };
}
