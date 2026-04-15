import { ReportDefinition } from '../types';
import { ReportCard } from './ReportCard';
import { Card } from '../ui/Card';
import { Flex } from '../ui/Flex';
import { Loader } from '../ui/Loader';
import { PanelHeader } from '../ui/PanelHeader';

interface ReportsPanelProps {
  reports: ReportDefinition[];
  isLoading: boolean;
  busyKey: string | null;
  onRefresh: () => void;
  onQueueRun: (reportId: string, format: 'xlsx' | 'pdf') => void;
}

// Управляет состояниями панели отчётов: загрузка, ручное обновление и отрисовка списка.
export function ReportsPanel({
  reports,
  isLoading,
  busyKey,
  onRefresh,
  onQueueRun,
}: ReportsPanelProps) {
  return (
    <Card>
      <Flex gap="lg" vertical>
        <PanelHeader
          actionLabel="Обновить"
          actionLoading={isLoading && reports.length > 0}
          onActionClick={onRefresh}
          title="Доступные отчёты"
        />

        {isLoading && reports.length === 0 ? (
          <Loader centered label="Загружаем список отчётов..." />
        ) : (
          <div className="report-grid">
            {reports.map((report) => (
              <ReportCard
                key={report.id}
                report={report}
                busyKey={busyKey}
                onQueueRun={onQueueRun}
              />
            ))}
          </div>
        )}
      </Flex>
    </Card>
  );
}
