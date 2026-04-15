import { Card } from '../ui/Card';
import { Typography } from '../ui/Typography';

interface StatusBannerProps {
  message: string | null;
}

// Общее место для временных статусов и ошибок, которые приходят из data-hooks.
export function StatusBanner({ message }: StatusBannerProps) {
  if (!message) {
    return null;
  }

  return (
    <Card className="status-banner" variant="notice">
      <Typography variant="body">{message}</Typography>
    </Card>
  );
}
