import { Hero } from '../components/Hero';
import { ReportsPanel } from '../components/ReportsPanel';
import { RunsPanel } from '../components/RunsPanel';
import { StatusBanner } from '../components/StatusBanner';
import { ReportDefinition, ReportRun } from '../types';
import { Flex } from '../ui/Flex';
import { Layout } from '../ui/Layout';

interface AppViewProps {
  reports: ReportDefinition[];
  runs: ReportRun[];
  reportsLoading: boolean;
  runsLoading: boolean;
  busyKey: string | null;
  message: string | null;
  activeRuns: number;
  refreshReports: () => void;
  refreshRuns: () => void;
  queueRun: (reportId: string, format: 'xlsx' | 'pdf') => void;
}

// Чистый экранный компонент: получает готовую модель и отвечает только за композицию.
export function AppView(props: AppViewProps) {
  return (
    <Layout as="div" className="app-shell" variant="page">
      <Flex gap="xl" vertical>
        <Hero reportCount={props.reports.length} activeRuns={props.activeRuns} />
        <StatusBanner message={props.message} />

        <Layout as="main" gap="xl" variant="columns">
          <ReportsPanel
            reports={props.reports}
            isLoading={props.reportsLoading}
            busyKey={props.busyKey}
            onRefresh={props.refreshReports}
            onQueueRun={props.queueRun}
          />
          <RunsPanel
            isLoading={props.runsLoading}
            runs={props.runs}
            onRefresh={props.refreshRuns}
          />
        </Layout>
      </Flex>
    </Layout>
  );
}
