import { Card } from '../ui/Card';
import { Flex } from '../ui/Flex';
import { Typography } from '../ui/Typography';

interface HeroProps {
  reportCount: number;
  activeRuns: number;
}

// Вводный блок, который объясняет идею продукта и показывает быстрые системные метрики.
export function Hero({ reportCount, activeRuns }: HeroProps) {
  return (
    <Card as="header" className="hero-card" variant="hero">
      <Flex className="hero-content" gap="lg" vertical>
        <Typography variant="eyebrow">Прототип платформы отчётов</Typography>
        <Typography as="h1" variant="display">
          Путь от идеи отчёта до готового результата за один рабочий день
        </Typography>
        <Typography className="hero-copy" variant="muted">
          Nest отвечает за реестр отчётов, асинхронную генерацию, абстракцию источников и выдачу файлов.
          React остаётся тонким и понятным: хуки держат логику данных, а компоненты отвечают только за отображение.
        </Typography>
      </Flex>
      <Flex className="hero-stats" gap="md" vertical>
        <Card className="stat-card" variant="soft">
          <Flex gap="sm" vertical>
            <Typography variant="statLabel">Отчётов</Typography>
            <Typography as="strong" variant="statValue">
              {reportCount}
            </Typography>
          </Flex>
        </Card>
        <Card className="stat-card" variant="soft">
          <Flex gap="sm" vertical>
            <Typography variant="statLabel">Активных запусков</Typography>
            <Typography as="strong" variant="statValue">
              {activeRuns}
            </Typography>
          </Flex>
        </Card>
      </Flex>
    </Card>
  );
}
