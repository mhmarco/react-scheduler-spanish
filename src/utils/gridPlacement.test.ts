import { describe, expect, it } from "vitest";
import { browserZones, inBrowserZone, utc } from "@/test/zones";
import { SchedulerProjectData } from "@/types/global";
import { getCellDate } from "./getCellDate";
import { getPendingSelectionCells } from "./getPendingSelectionCells";
import { getTileProperties } from "./getTileProperties";
import { gridDayjs } from "./gridTime";
import { parseDay } from "./dates";
import { selectionOverlaps } from "./selectionOverlaps";
import { setProjectsInRows } from "./setProjectsInRows";

// A week across Chile's spring-forward night (Sunday 2026-09-06 has no 00:00-00:59) with a service every night at
// 00:30 on the axis, and the same week around the autumn night (2026-04-04 has 23:00-23:59 twice).
const springWeek = [3, 4, 5, 6, 7, 8, 9].map((d) => utc(2026, 9, d, 0, 30));
const autumnWeek = [1, 2, 3, 4, 5, 6, 7].map((d) => utc(2026, 4, d, 23, 30));

const place = (start: Date, end: Date, rangeStart: Date, zoom: number) =>
  getTileProperties(0, gridDayjs(rangeStart), gridDayjs(rangeStart).add(60, "day"), start, end, zoom);

const project = (id: string, start: Date, end: Date): SchedulerProjectData => ({
  segmentId: id,
  reservationId: id,
  startDate: start,
  endDate: end,
  occupancy: 0,
  title: id,
  bookingNumber: id
});

describe("tile placement on the axis", () => {
  it.each(browserZones)("puts each night of the spring week one day column on in a %s browser", (zone) => {
    inBrowserZone(zone, () => {
      const rangeStart = utc(2026, 9, 1, 14);
      const lefts = springWeek.map((at) => place(at, at, rangeStart, 1).x);
      expect(lefts).toEqual([2, 3, 4, 5, 6, 7, 8].map((col) => col * 50));
      expect(springWeek.map((at) => place(at, at, rangeStart, 1).width)).toEqual(Array(7).fill(50));
    });
  });

  it.each(browserZones)("puts each night of the autumn week one day column on in a %s browser", (zone) => {
    inBrowserZone(zone, () => {
      const rangeStart = utc(2026, 3, 30, 9);
      expect(autumnWeek.map((at) => place(at, at, rangeStart, 1).x)).toEqual([2, 3, 4, 5, 6, 7, 8].map((c) => c * 50));
    });
  });

  it.each(browserZones)("gives a tour over the spring night exactly its days in a %s browser", (zone) => {
    inBrowserZone(zone, () => {
      const tile = place(utc(2026, 9, 5, 8), utc(2026, 9, 7, 18), utc(2026, 9, 1), 1);
      expect(tile).toMatchObject({ x: 4 * 50, width: 3 * 50 });
    });
  });

  it.each(browserZones)("spaces the hour columns evenly through the spring night in a %s browser", (zone) => {
    inBrowserZone(zone, () => {
      const rangeStart = utc(2026, 9, 5, 12);
      const at = (h: number) => place(utc(2026, 9, 5, 12 + h), utc(2026, 9, 5, 12 + h), rangeStart, 2).x;
      expect([at(11), at(12), at(13), at(14)].map((x, i, xs) => (i ? x - xs[i - 1] : 0))).toEqual([0, 50, 50, 50]);
    });
  });

  it.each(browserZones)("stacks two services of the same day and keeps the next day's on the row in a %s browser", (zone) => {
    inBrowserZone(zone, () => {
      const rows = setProjectsInRows([
        project("a", utc(2026, 9, 6, 0, 30), utc(2026, 9, 6, 0, 30)),
        project("b", utc(2026, 9, 6, 23, 30), utc(2026, 9, 6, 23, 30)),
        project("c", utc(2026, 9, 7, 0, 15), utc(2026, 9, 7, 0, 15))
      ]);
      expect(rows.map((row) => row.map((p) => p.segmentId))).toEqual([["a", "c"], ["b"]]);
    });
  });
});

describe("click to add (L29)", () => {
  it.each(browserZones)("selects a clicked day from its first minute, whatever hour the board opened at, in a %s browser", (zone) => {
    inBrowserZone(zone, () => {
      const rangeStart = parseDay(gridDayjs(utc(2026, 12, 10, 15, 0)));
      expect(getCellDate(4, 1, rangeStart).toISOString()).toBe("2026-12-14T00:00:00.000Z");
      expect(getCellDate(1, 0, rangeStart).toISOString()).toBe("2026-12-17T00:00:00.000Z");
      expect(getCellDate(4, 2, rangeStart).toISOString()).toBe("2026-12-10T19:00:00.000Z");
    });
  });

  it("counts a service earlier in the clicked day as a conflict", () => {
    const rangeStart = parseDay(gridDayjs(utc(2026, 12, 10, 15, 0)));
    const dayStart = getCellDate(4, 1, rangeStart).getTime();
    const dayEnd = gridDayjs(dayStart).endOf("day").valueOf();
    const morning = utc(2026, 12, 14, 7).getTime();
    expect(selectionOverlaps(dayStart, dayEnd, morning, morning)).toBe(true);
  });

  it("counts a transfer at the day's first minute or last second, and not a tour that ended as it began", () => {
    const start = utc(2026, 12, 14).getTime();
    const end = utc(2026, 12, 14, 23, 59, 59, 999).getTime();
    expect(selectionOverlaps(start, end, start, start)).toBe(true);
    expect(selectionOverlaps(start, end, utc(2026, 12, 14, 23, 59, 30).getTime(), utc(2026, 12, 14, 23, 59, 30).getTime())).toBe(true);
    expect(selectionOverlaps(start, end, utc(2026, 12, 13, 8).getTime(), start)).toBe(false);
    expect(selectionOverlaps(start, end, utc(2026, 12, 15).getTime(), utc(2026, 12, 15).getTime())).toBe(false);
  });
});

describe("pending multi-select boxes", () => {
  const openedMidDay = parseDay(gridDayjs(utc(2026, 12, 1, 14, 0)));
  const daySelection = (cell: number) => {
    const start = getCellDate(cell, 1, openedMidDay);
    return { start, end: gridDayjs(start).endOf("day").toDate() };
  };

  it.each(browserZones)("draws a selection on day N in column N when the board opened mid-day, in a %s browser", (zone) => {
    inBrowserZone(zone, () => {
      const cells = [0, 1, 4, 9].map((n) => {
        const { start, end } = daySelection(n);
        return getPendingSelectionCells(start, end, 1, openedMidDay);
      });
      expect(cells).toEqual([0, 1, 4, 9].map((n) => ({ cellsFromStart: n, cellSpan: 1 })));
    });
  });

  it.each(browserZones)("draws a week selection in its own week column, in a %s browser", (zone) => {
    inBrowserZone(zone, () => {
      const start = getCellDate(2, 0, openedMidDay);
      const end = gridDayjs(start).endOf("day").toDate();
      expect(getPendingSelectionCells(start, end, 0, openedMidDay)).toEqual({ cellsFromStart: 2, cellSpan: 1 });
    });
  });

  it.each(browserZones)("keeps a moved selection on its new day from 00:00 to 23:59, in a %s browser", (zone) => {
    inBrowserZone(zone, () => {
      const { start, end } = daySelection(4);
      const { cellsFromStart } = getPendingSelectionCells(start, end, 1, openedMidDay);
      const movedStart = getCellDate(cellsFromStart + 2, 1, openedMidDay);
      const movedEnd = new Date(movedStart.getTime() + (end.getTime() - start.getTime()));
      expect(movedStart.toISOString()).toBe("2026-12-07T00:00:00.000Z");
      expect(movedEnd.toISOString()).toBe("2026-12-07T23:59:59.999Z");
      expect(getPendingSelectionCells(movedStart, movedEnd, 1, openedMidDay)).toEqual({ cellsFromStart: 6, cellSpan: 1 });
    });
  });
});
