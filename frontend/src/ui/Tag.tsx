import { ReactNode } from 'react';

type TagVariant =
  | 'format'
  | 'source'
  | 'statusQueued'
  | 'statusRunning'
  | 'statusCompleted'
  | 'statusFailed';

interface TagProps {
  children: ReactNode;
  variant: TagVariant;
}

// Универсальный pill-компонент для форматов, источников и статусов, чтобы визуальный язык был единым.
export function Tag({ children, variant }: TagProps) {
  return <span className={`ui-tag ui-tag-${variant}`}>{children}</span>;
}
