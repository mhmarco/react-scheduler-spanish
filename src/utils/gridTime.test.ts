import { afterEach, describe, expect, it } from "vitest";
import { browserZones, inBrowserZone, utc } from "@/test/zones";
import { parseDay } from "./dates";
import { getColumnGeometry } from "./getColumnGeometry";
import { browserWallNow, gridDayKey, gridDayjs, gridNow, setGridNow } from "./gridTime";

afterEach(() => setGridNow(undefined));

describe("the grid's UTC axis", () => {
  it.each(browserZones)("reads a Date by its UTC fields in a %s browser", (zone) => {
    inBrowserZone(zone, () => {
      expect(gridDayjs(utc(2026, 12, 24, 23, 30)).format("YYYY-MM-DD HH:mm")).toBe("2026-12-24 23:30");
      expect(gridDayjs(utc(2026, 9, 6, 0, 30)).format("YYYY-MM-DD HH:mm")).toBe("2026-09-06 00:30");
      expect(gridDayKey(utc(2026, 12, 31, 23, 59))).toBe("2026-12-31");
    });
  });

  it.each(browserZones)("counts Santiago's 23-hour day as 24 hours on the axis in a %s browser", (zone) => {
    inBrowserZone(zone, () => {
      const day = gridDayjs(utc(2026, 9, 6));
      expect(day.endOf("day").diff(day, "hour", true)).toBeCloseTo(24, 6);
      expect(day.add(1, "day").format("YYYY-MM-DD HH:mm")).toBe("2026-09-07 00:00");
      expect(gridDayjs(utc(2026, 4, 4)).add(1, "day").format("YYYY-MM-DD HH:mm")).toBe("2026-04-05 00:00");
    });
  });
});

describe("the grid's now", () => {
  it.each(browserZones)("is the host's now, so today is the host's day in a %s browser", (zone) => {
    inBrowserZone(zone, () => {
      setGridNow(() => utc(2026, 12, 24, 23, 30));

      expect(gridNow().format("YYYY-MM-DD HH:mm")).toBe("2026-12-24 23:30");
      expect(parseDay(gridDayjs(utc(2026, 12, 24, 0, 0))).isCurrentDay).toBe(true);
      expect(parseDay(gridDayjs(utc(2026, 12, 25, 0, 0))).isCurrentDay).toBe(false);

      const rangeStart = parseDay(gridDayjs(utc(2026, 12, 20, 15, 0)));
      expect(getColumnGeometry(gridNow(), 1, rangeStart, 30)).toEqual({ x: 4 * 50, width: 50 });
    });
  });

  it("defaults to the browser's own wall clock on the axis", () => {
    inBrowserZone("America/Santiago", () => {
      const before = Date.now();
      const now = browserWallNow();
      const local = new Date(before);
      expect(now.getUTCHours()).toBe(local.getHours());
      expect(now.getUTCDate()).toBe(local.getDate());
    });
  });
});
