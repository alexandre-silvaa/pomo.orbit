export type IHistoryEntry = {
  readonly sessions: number;
  readonly minutes: number;
};

export type IHistoryStore = Readonly<Record<string, IHistoryEntry>>;

export type IHistoryDay = {
  readonly key: string;
  readonly label: string;
  readonly weekday: string;
  readonly sessions: number;
  readonly minutes: number;
};

export type IHistoryPresentation = {
  readonly today: IHistoryDay;
  readonly days: readonly IHistoryDay[];
  readonly todayCaption: string;
  readonly weekCaption: string;
  readonly isEmpty: boolean;
};
