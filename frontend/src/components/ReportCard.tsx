import { ReportDefinition } from '../types';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Flex } from '../ui/Flex';
import { Tag } from '../ui/Tag';
import { Typography } from '../ui/Typography';

interface ReportCardProps {
  report: ReportDefinition;
  busyKey: string | null;
  onQueueRun: (reportId: string, format: 'xlsx' | 'pdf') => void;
}

// Презентационная карточка одного отчёта и доступных для него действий.
export function ReportCard({ report, busyKey, onQueueRun }: ReportCardProps) {
  const getSourceKindLabel = (kind: ReportDefinition['sources'][number]['kind']) => {
    if (kind === 'db') {
      return 'БД';
    }
    if (kind === 'file') {
      return 'Файл';
    }
    return 'API';
  };

  return (
    <Card as="article" variant="soft">
      <Flex className="report-card-top" gap="md" justify="between">
        <Flex gap="sm" vertical>
          <Typography as="h3" variant="cardTitle">
            {report.name}
          </Typography>
          <Typography variant="caption">{report.description}</Typography>
        </Flex>
        <Tag variant="format">{report.supportedFormats.join(' / ')}</Tag>
      </Flex>

      <Flex className="source-list" gap="sm" wrap>
        {report.sources.map((source) => (
          <Tag key={source.id} variant="source">
            {getSourceKindLabel(source.kind)}: {source.id}
          </Tag>
        ))}
      </Flex>

      <Flex className="actions" gap="sm" wrap>
        {report.supportedFormats.map((format) => {
          const key = `${report.id}:${format}`;
          return (
            <Button
              key={format}
              disabled={busyKey === key}
              onClick={() => onQueueRun(report.id, format)}
              variant={format === 'pdf' ? 'secondary' : 'primary'}
            >
              {busyKey === key ? 'Ставим в очередь...' : `Сформировать ${format.toUpperCase()}`}
            </Button>
          );
        })}
      </Flex>
    </Card>
  );
}
