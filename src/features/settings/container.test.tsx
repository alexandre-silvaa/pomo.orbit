import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import config from '@/shared/config/config';
import SettingsContainer from './container';
import SettingsProvider from './provider';

const renderScreen = () =>
  render(
    <SettingsProvider>
      <SettingsContainer />
    </SettingsProvider>,
  );

describe('SettingsContainer', () => {
  it('salva as configurações editadas', async () => {
    const user = userEvent.setup();
    renderScreen();

    const focus = screen.getByLabelText('Foco (minutos)');
    await user.clear(focus);
    await user.type(focus, '40');
    await user.click(screen.getByRole('button', { name: 'Salvar' }));

    expect(await screen.findByRole('status')).toHaveTextContent('Salvo!');
    expect(
      JSON.parse(localStorage.getItem(config.STORAGE.SETTINGS) ?? '{}'),
    ).toMatchObject({ focusMinutes: 40 });
  });

  it('mostra erro de validação e não salva', async () => {
    const user = userEvent.setup();
    renderScreen();

    const focus = screen.getByLabelText('Foco (minutos)');
    await user.clear(focus);
    await user.type(focus, '0');
    await user.click(screen.getByRole('button', { name: 'Salvar' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Mínimo de 1');
    expect(localStorage.getItem(config.STORAGE.SETTINGS)).toBeNull();
  });

  it('restaura o padrão', async () => {
    const user = userEvent.setup();
    renderScreen();

    const focus = screen.getByLabelText('Foco (minutos)');
    await user.clear(focus);
    await user.type(focus, '40');
    await user.click(screen.getByRole('button', { name: 'Restaurar padrão' }));

    expect(screen.getByLabelText('Foco (minutos)')).toHaveValue(25);
  });
});
