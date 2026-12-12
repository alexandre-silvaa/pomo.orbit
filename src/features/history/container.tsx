import { useState } from 'react';
import HistoryPresentation from './presentation';
import { loadHistory } from './storage';
import type { IHistoryPresentation } from './types';
import { buildDays } from './utils/build-days';

const DAYS_SHOWN = 7;

const pluralizeFocus = (count: number) => (count === 1 ? 'foco' : 'focos');

export default function HistoryContainer() {
  const [days] = useState(() => buildDays(loadHistory(), DAYS_SHOWN));

  const today = days[0];
  const totalSessions = days.reduce((total, day) => total + day.sessions, 0);

  const presentationProps: IHistoryPresentation = {
    today,
    days,
    todayCaption: `${pluralizeFocus(today.sessions)} hoje · ${today.minutes} min`,
    weekCaption: `${totalSessions} ${pluralizeFocus(totalSessions)} nos últimos ${DAYS_SHOWN} dias`,
    isEmpty: totalSessions === 0,
  };

  return <HistoryPresentation {...presentationProps} />;
}
