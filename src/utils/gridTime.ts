import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import weekOfYear from "dayjs/plugin/weekOfYear";
import dayOfYear from "dayjs/plugin/dayOfYear";
import isoWeek from "dayjs/plugin/isoWeek";
import isBetween from "dayjs/plugin/isBetween";
import isSameOrBefore from "dayjs/plugin/isSameOrBefore";
import isSameOrAfter from "dayjs/plugin/isSameOrAfter";
import duration from "dayjs/plugin/duration";

dayjs.extend(utc);
dayjs.extend(weekOfYear);
dayjs.extend(dayOfYear);
dayjs.extend(isoWeek);
dayjs.extend(isBetween);
dayjs.extend(isSameOrBefore);
dayjs.extend(isSameOrAfter);
dayjs.extend(duration);

// The grid runs on a UTC axis: every Date it takes or hands back carries the wall time it shows in its UTC fields
// (Date.UTC(year, month, day, hour, minute)), so the browser's zone and its daylight-saving changes never move a
// tile. The host converts instants to that axis before they reach the grid and back after a drop, click or resize.
export const gridDayjs = (value: dayjs.ConfigType): dayjs.Dayjs => dayjs.utc(value);

export type GridNow = () => Date;

// Without a `now` prop the grid shows the browser's own wall clock on the axis, which is what a host that hands the
// grid browser-local wall times expects.
export const browserWallNow: GridNow = () => {
  const d = new Date();
  return new Date(
    Date.UTC(d.getFullYear(), d.getMonth(), d.getDate(), d.getHours(), d.getMinutes(), d.getSeconds(), d.getMilliseconds())
  );
};

let nowSource: GridNow = browserWallNow;

// One clock per page: every Scheduler on it is handed the same `now`.
export const setGridNow = (now: GridNow | undefined): void => {
  nowSource = now ?? browserWallNow;
};

export const gridNow = (): dayjs.Dayjs => dayjs.utc(nowSource());

export const gridDayKey = (value: dayjs.ConfigType): string => gridDayjs(value).format("YYYY-MM-DD");
