import { useState } from 'react';
import HistoryPresentation from './presentation';
import { loadHistory } from './storage';
import type { IHistoryPresentation } from './types';
import { buildDays } from './utils/build-days';

const DAYS_SHOWN = 7;

export default function HistoryContainer() {
  const [days] = useState(() => buildDays(loadHistory(), DAYS_SHOWN));

  const presentationProps: IHistoryPresentation = {
    today: days[0],
    days,
    totalSessions: days.reduce((total, day) => total + day.sessions, 0),
  };

  return <HistoryPresentation {...presentationProps} />;
}
