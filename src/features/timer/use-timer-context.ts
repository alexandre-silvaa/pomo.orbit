import { useContext } from 'react';
import { TimerContext } from './context';

export function useTimerContext() {
  const context = useContext(TimerContext);
  if (!context) {
    throw new Error('useTimerContext deve ser usado dentro de TimerProvider');
  }
  return context;
}
