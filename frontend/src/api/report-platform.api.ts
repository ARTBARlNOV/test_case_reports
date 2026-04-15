import { ReportDefinition, ReportRun } from '../types';

// Централизует нормализацию HTTP-ошибок, чтобы hooks и view работали с обычными текстовыми сообщениями.
async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, init);

  if (!response.ok) {
    const payload = (await response.json().catch(() => ({}))) as {
      message?: string | string[];
      error?: string;
    };
    const message = Array.isArray(payload.message)
      ? payload.message.join(', ')
      : payload.message ?? payload.error ?? `Ошибка запроса: ${response.status}`;

    throw new Error(message);
  }

  return response.json() as Promise<T>;
}

export const reportPlatformApi = {
  getReports: () => request<{ reports: ReportDefinition[] }>('/api/reports'),
  getRuns: () => request<{ runs: ReportRun[] }>('/api/runs'),
  // UI работает через один общий API запуска, а не через отдельные endpoint'ы под каждый отчёт.
  createRun: (input: { reportId: string; format: 'xlsx' | 'pdf' }) =>
    request<{ run: ReportRun }>('/api/runs', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(input),
    }),
};
