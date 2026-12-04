interface EventPeriod {
  dat_inicio: string;
  dat_termino: string;
}

export function getCurrentYearDates(today = new Date()) {
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return { dataInicial: `${year}-01-01`, dataFinal: `${year}-${month}-${day}` };
}

export function getEventFilterDates(event?: EventPeriod, today = new Date()) {
  return event
    ? { dataInicial: event.dat_inicio, dataFinal: event.dat_termino }
    : getCurrentYearDates(today);
}

export function parseFilterDate(value: string): Date {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}