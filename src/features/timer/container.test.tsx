import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SettingsProvider } from '@/features/settings';
import { loadHistory } from '@/features/history';
import TimerContainer from './container';
import TimerProvider from './provider';

const renderScreen = () =>
  render(
    <SettingsProvider>
      <TimerProvider>
        <TimerContainer />
      </TimerProvider>
    </SettingsProvider>,
  );

describe('TimerContainer', () => {
  it('mostra o foco parado em 25:00', () => {
    renderScreen();
    expect(screen.getByRole('timer')).toHaveTextContent('25:00');
    expect(screen.getByRole('button', { name: 'Iniciar foco' })).toBeInTheDocument();
  });

  it('troca de modo', async () => {
    const user = userEvent.setup();
    renderScreen();
    await user.click(screen.getByRole('button', { name: 'Pausa longa' }));
    expect(screen.getByRole('timer')).toHaveTextContent('15:00');
  });

  it('alterna entre iniciar, pausar e continuar', async () => {
    const user = userEvent.setup();
    renderScreen();
    await user.click(screen.getByRole('button', { name: 'Iniciar foco' }));
    await user.click(screen.getByRole('button', { name: 'Pausar' }));
    expect(screen.getByRole('button', { name: 'Continuar' })).toBeInTheDocument();
  });

  it('registra o foco concluído no histórico', () => {
    vi.useFakeTimers();
    try {
      renderScreen();
      act(() => screen.getByRole('button', { name: 'Iniciar foco' }).click());
      act(() => vi.advanceTimersByTime(25 * 60_000 + 500));

      expect(screen.getByText('Focos concluídos: 1')).toBeInTheDocument();
      expect(Object.values(loadHistory())[0]).toEqual({ sessions: 1, minutes: 25 });
    } finally {
      vi.useRealTimers();
    }
  });
});
