import { Typography } from './Typography';
import { Flex } from './Flex';

interface LoaderProps {
  label?: string;
  size?: 'sm' | 'md';
  centered?: boolean;
}

// Единый индикатор загрузки для первичного fetch и компактных refresh-состояний в панелях.
export function Loader({
  label = 'Загрузка...',
  size = 'md',
  centered = false,
}: LoaderProps) {
  return (
    <Flex
      align="center"
      className={centered ? 'ui-loader ui-loader-centered' : 'ui-loader'}
      gap="sm"
    >
      <span
        aria-hidden="true"
        className={size === 'sm' ? 'ui-loader-spinner ui-loader-spinner-sm' : 'ui-loader-spinner'}
      />
      <Typography variant="caption">{label}</Typography>
    </Flex>
  );
}
