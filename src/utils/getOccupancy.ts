import dayjs from "dayjs";
import { gridDayjs } from "@/utils/gridTime";
import { SchedulerProjectData, OccupancyData, ZoomLevel } from "@/types/global";
import { getWeekOccupancy } from "./getWeekOccupancy";
import { getDayOccupancy } from "./getDayOccupancy";
import { getHourOccupancy } from "./getHourOccupancy";

export const getOccupancy = (
  resource: SchedulerProjectData[][],
  resourceIndex: number,
  focusedDate: dayjs.Dayjs,
  zoom: ZoomLevel,
  includeTakenHoursOnWeekendsInDayView = false
): OccupancyData => {
  if (resourceIndex < 0)
    return {
      taken: { hours: 0, minutes: 0 },
      free: { hours: 0, minutes: 0 },
      overtime: { hours: 0, minutes: 0 }
    };

  const occupancy = resource.flat(2).filter((item) => {
    if (zoom === 1) {
      return gridDayjs(focusedDate).isBetween(item.startDate, item.endDate, "day", "[]");
    } else if (zoom === 2) {
      return gridDayjs(focusedDate).isBetween(item.startDate, item.endDate, "hour", "[]");
    } else {
      return (
        gridDayjs(item.startDate).isBetween(
          gridDayjs(focusedDate),
          gridDayjs(focusedDate).add(6, "days"),
          "day",
          "[]"
        ) || gridDayjs(focusedDate).isBetween(gridDayjs(item.startDate), gridDayjs(item.endDate), "day", "[]")
      );
    }
  });

  switch (zoom) {
    case 1:
      return getDayOccupancy(occupancy, focusedDate, zoom, includeTakenHoursOnWeekendsInDayView);
    case 2:
      return getHourOccupancy(occupancy, focusedDate);
    default:
      return getWeekOccupancy(occupancy, focusedDate, zoom);
  }
};
