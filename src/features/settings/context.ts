import { createContext } from 'react';
import type { ISettingsContext } from './types';

export const SettingsContext = createContext<ISettingsContext | null>(null);
