import { ReportRun } from '../types';
import { Card } from '../ui/Card';
import { Flex } from '../ui/Flex';
import { LinkButton } from '../ui/LinkButton';
import { Loader } from '../ui/Loader';
import { PanelHeader } from '../ui/PanelHeader';
import { Tag } from '../ui/Tag';

interface RunsPanelProps {
  runs: ReportRun[];
  isLoading: boolean;
  onRefresh: () => void;
}

const formatDate = (value: string | null) => (value ? new Date(value).toLocaleString() : '—');
const getStatusLabel = (status: ReportRun['status']) => {
  if (status === 'queued') {
    return 'в очереди';
  }
  if (status === 'running') {
    return 'в работе';
  }
  if (status === 'completed') {
    return 'готов';
  }
  return 'ошибка';
};
const formatSourceSummary = (summary: string[]) =>
  summary.map((item) => item.replace(/^db:/, 'БД: ').replace(/^file:/, 'Файл: ').replace(/^api:/, 'API: ')).join(', ');

// Показывает последние запуски и делает асинхронный жизненный цикл видимым для пользователя.
export function RunsPanel({ runs, isLoading, onRefresh }: RunsPanelProps) {
  return (
    <Card>
      <Flex gap="lg" vertical>
        <PanelHeader
          actionLabel="Обновить"
          actionLoading={isLoading && runs.length > 0}
          onActionClick={onRefresh}
          title="Последние запуски"
        />

        {isLoading && runs.length === 0 ? (
          <Loader centered label="Загружаем список запусков..." />
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Отчёт</th>
                  <th>Формат</th>
                  <th>Статус</th>
                  <th>Запрошен</th>
                  <th>Источники</th>
                  <th>Действие</th>
                </tr>
              </thead>
              <tbody>
                {runs.length === 0 ? (
                  <tr>
                    <td className="empty" colSpan={6}>
                      Запусков ещё нет. Сформируй отчёт, чтобы проверить асинхронный сценарий.
                    </td>
                  </tr>
                ) : (
                  runs.map((run) => (
                    <tr key={run.id}>
                      <td>{run.reportName}</td>
                      <td>{run.format.toUpperCase()}</td>
                      <td>
                        <Tag
                          variant={
                            run.status === 'queued'
                              ? 'statusQueued'
                              : run.status === 'running'
                                ? 'statusRunning'
                                : run.status === 'completed'
                                  ? 'statusCompleted'
                                  : 'statusFailed'
                          }
                        >
                          {getStatusLabel(run.status)}
                        </Tag>
                      </td>
                      <td>{formatDate(run.requestedAt)}</td>
                      <td>{run.sourceSummary.length > 0 ? formatSourceSummary(run.sourceSummary) : 'Ожидаем данные'}</td>
                      <td>
                        {run.status === 'completed' ? (
                          <LinkButton href={`/api/runs/${run.id}/download`}>
                            Скачать
                          </LinkButton>
                        ) : run.status === 'failed' ? (
                          <span className="error-text">{run.error ?? 'Ошибка'}</span>
                        ) : (
                          'Обработка'
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </Flex>
    </Card>
  );
}
