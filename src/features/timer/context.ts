import { createContext } from 'react';
import type { ITimerState } from './types';

export const TimerContext = createContext<ITimerState | null>(null);
