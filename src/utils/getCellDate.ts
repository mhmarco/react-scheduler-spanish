import { Day, ZoomLevel } from "@/types/global";
import { gridNow } from "@/utils/gridTime";

// The first moment of the grid cell `cellIndex` columns from the range start, on the grid's UTC axis. A day or week
// cell starts at its first minute; the range's own hour (the hour the board was opened at) would leave the earlier
// part of the clicked day out of the selection and its conflict check.
export const getCellDate = (cellIndex: number, zoom: ZoomLevel, startDate: Day): Date => {
  const baseDate = gridNow()
    .year(startDate.year)
    .month(startDate.month)
    .date(startDate.dayOfMonth)
    .hour(zoom === 2 ? startDate.hour : 0)
    .minute(0)
    .second(0)
    .millisecond(0);

  switch (zoom) {
    case 0:
      return baseDate.add(cellIndex * 7, "days").toDate();
    case 2:
      return baseDate.add(cellIndex, "hours").toDate();
    default:
      return baseDate.add(cellIndex, "days").toDate();
  }
};
