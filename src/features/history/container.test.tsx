import { render, screen } from '@testing-library/react';
import HistoryContainer from './container';
import { recordFocusSession } from './storage';

describe('HistoryContainer', () => {
  it('mostra os focos concluídos hoje', () => {
    recordFocusSession(25);
    recordFocusSession(25);
    render(<HistoryContainer />);

    expect(screen.getByRole('heading', { name: 'Histórico' })).toBeInTheDocument();
    expect(screen.getByText('focos hoje · 50 min')).toBeInTheDocument();
  });

  it('mostra zeros sem histórico', () => {
    render(<HistoryContainer />);
    expect(screen.getByText('focos hoje · 0 min')).toBeInTheDocument();
    expect(screen.getByText(/primeira estrela/)).toBeInTheDocument();
  });
});
