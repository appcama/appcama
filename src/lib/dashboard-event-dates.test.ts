import { describe, test } from "node:test";
import { deepStrictEqual } from "node:assert/strict";
import { getEventFilterDates, parseFilterDate } from "./dashboard-event-dates";

describe("período dos filtros de evento", () => {
  test("usa as datas cadastradas mesmo fora do ano atual", () => {
    deepStrictEqual(getEventFilterDates({ dat_inicio: "2025-02-28", dat_termino: "2025-03-05" }),
      { dataInicial: "2025-02-28", dataFinal: "2025-03-05" });
  });

  test("sem evento, restaura janeiro até hoje", () => {
    deepStrictEqual(getEventFilterDates(undefined, new Date(2026, 11, 4)),
      { dataInicial: "2026-01-01", dataFinal: "2026-12-04" });
  });

  test("preserva o dia cadastrado no fuso local", () => {
    const date = parseFilterDate("2025-03-01");
    deepStrictEqual([date!.getFullYear(), date!.getMonth(), date!.getDate()], [2025, 2, 1]);
  });

  test("aceita data com horário e evento sem término", () => {
    deepStrictEqual(getEventFilterDates({ dat_inicio: "2025-06-10T00:00:00+00:00", dat_termino: null }),
      { dataInicial: "2025-06-10", dataFinal: "2025-06-10" });
  });
});
