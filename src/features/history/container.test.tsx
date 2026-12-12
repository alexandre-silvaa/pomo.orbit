import { render, screen } from '@testing-library/react';
import HistoryContainer from './container';
import { recordFocusSession } from './storage';

describe('HistoryContainer', () => {
  it('mostra os focos concluídos hoje', () => {
    recordFocusSession(25);
    recordFocusSession(25);
    render(<HistoryContainer />);

    expect(screen.getByRole('heading', { name: 'Histórico' })).toBeInTheDocument();
    expect(screen.getByText(/Hoje:/)).toHaveTextContent('Hoje: 2 focos (50 min)');
  });

  it('mostra zeros sem histórico', () => {
    render(<HistoryContainer />);
    expect(screen.getByText(/Hoje:/)).toHaveTextContent('Hoje: 0 focos (0 min)');
  });
});
