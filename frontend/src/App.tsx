import { AppView } from './app/AppView';
import { useReportPlatform } from './app/hooks/useReportPlatform';

// Корневой контейнер связывает модель экрана с чистым view-компонентом.
export default function App() {
  const model = useReportPlatform();

  return <AppView {...model} />;
}
