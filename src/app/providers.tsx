import type { ReactNode } from 'react';
import { SettingsProvider } from '@/features/settings';
import { TimerProvider } from '@/features/timer';

export default function Providers({ children }: { readonly children: ReactNode }) {
  return (
    <SettingsProvider>
      <TimerProvider>{children}</TimerProvider>
    </SettingsProvider>
  );
}
