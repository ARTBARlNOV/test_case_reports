import { ReactNode } from 'react';

import { Button } from './Button';
import { Flex } from './Flex';
import { Loader } from './Loader';
import { Typography } from './Typography';

interface PanelHeaderProps {
  title: string;
  actionLabel?: string;
  onActionClick?: () => void;
  actionLoading?: boolean;
}

// Переиспользуемый паттерн "заголовок + действие" для основных data-панелей.
export function PanelHeader({
  title,
  actionLabel,
  onActionClick,
  actionLoading = false,
}: PanelHeaderProps) {
  return (
    <Flex align="center" className="panel-head" justify="between">
      <Flex align="center" gap="sm">
        <Typography as="h2" variant="sectionTitle">
          {title}
        </Typography>
        {actionLoading ? <Loader label="Обновляем" size="sm" /> : null}
      </Flex>
      {actionLabel && onActionClick ? (
        <Button disabled={actionLoading} onClick={onActionClick} variant="ghost">
          {actionLabel}
        </Button>
      ) : null}
    </Flex>
  );
}
