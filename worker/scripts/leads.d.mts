export interface DailyRow {
  day: string;
  event: string;
  page: string;
  placement: string;
  language: string;
  source: string;
  count: number;
}
export function totals(rows: DailyRow[], column: keyof DailyRow): [string, number][];
export function report(rows: DailyRow[], options: { days: number; remote: boolean }): string;
