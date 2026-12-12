import { createBrowserRouter } from 'react-router-dom';
import App from '@/App';
import { HistoryContainer } from '@/features/history';
import { SettingsContainer } from '@/features/settings';
import { TimerContainer } from '@/features/timer';
import PageShell from '@/shared/components/page-shell';

export const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      {
        element: <PageShell />,
        children: [
          { path: '/', element: <TimerContainer /> },
          { path: '/historico', element: <HistoryContainer /> },
          { path: '/configuracoes', element: <SettingsContainer /> },
        ],
      },
    ],
  },
]);
