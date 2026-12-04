interface EventPeriod {
  dat_inicio?: string | null;
  dat_termino?: string | null;
}

export function getCurrentYearDates(today = new Date()) {
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return { dataInicial: `${year}-01-01`, dataFinal: `${year}-${month}-${day}` };
}

/** Keeps only a valid YYYY-MM-DD part (event dates may come as timestamps or null). */
export function normalizeDateString(value?: string | null): string | null {
  if (!value) return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value);
  return match ? `${match[1]}-${match[2]}-${match[3]}` : null;
}

export function getEventFilterDates(event?: EventPeriod, today = new Date()) {
  const fallback = getCurrentYearDates(today);
  if (!event) return fallback;
  const inicio = normalizeDateString(event.dat_inicio);
  const fim = normalizeDateString(event.dat_termino);
  return {
    dataInicial: inicio ?? fim ?? fallback.dataInicial,
    dataFinal: fim ?? inicio ?? fallback.dataFinal,
  };
}

export function parseFilterDate(value: string): Date | undefined {
  const normalized = normalizeDateString(value);
  if (!normalized) return undefined;
  const [year, month, day] = normalized.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return isNaN(date.getTime()) ? undefined : date;
}

/** Allowed date range (YYYY-MM-DD) when an event is selected; undefined bounds mean free selection. */
export function getEventDateBounds(event?: EventPeriod): { min?: string; max?: string } {
  if (!event) return {};
  const inicio = normalizeDateString(event.dat_inicio);
  const fim = normalizeDateString(event.dat_termino);
  return { min: inicio ?? fim ?? undefined, max: fim ?? inicio ?? undefined };
}
