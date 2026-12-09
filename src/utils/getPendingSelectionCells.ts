import { Day, ZoomLevel } from "@/types/global";
import { getCellDate } from "@/utils/getCellDate";
import { gridDayjs } from "@/utils/gridTime";

// Measured from the same cell start click to add hands out (getCellDate), so a selection that starts at its day's
// first minute lands in its own column whatever hour the board was opened at.
export const getPendingSelectionCells = (
  selectionStart: Date,
  selectionEnd: Date,
  zoom: ZoomLevel,
  startDate: Day
): { cellsFromStart: number; cellSpan: number } => {
  const base = gridDayjs(getCellDate(0, zoom, startDate));
  const start = gridDayjs(selectionStart);
  const end = gridDayjs(selectionEnd);

  switch (zoom) {
    case 0:
      return {
        cellsFromStart: Math.floor(start.diff(base, "days") / 7),
        cellSpan: Math.max(1, Math.ceil(end.diff(start, "days") / 7) + 1)
      };
    case 2:
      return {
        cellsFromStart: start.diff(base, "hours"),
        cellSpan: Math.max(1, end.diff(start, "hours") + 1)
      };
    default:
      return {
        cellsFromStart: start.diff(base, "days"),
        cellSpan: Math.max(1, end.diff(start, "days") + 1)
      };
  }
};
