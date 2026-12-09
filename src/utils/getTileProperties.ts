import dayjs from "dayjs";
import { gridDayjs } from "@/utils/gridTime";
import { boxHeight, tileYOffset } from "@/constants";
import { TileProperties } from "@/types/global";
import { getTileXAndWidth } from "./getTileXAndWidth";

export const getTileProperties = (
  row: number,
  startDate: dayjs.Dayjs,
  endDate: dayjs.Dayjs,
  resourceStartDate: Date,
  resourceEndDate: Date,
  zoom: number
): TileProperties => {
  const y = row * boxHeight + tileYOffset;
  const rangeStartHour = startDate.hour();
  const rangeEndHour = endDate.hour();
  let parsedResourceStartDate;
  let parsedResourceEndDate;
  let parsedStartDate;
  let parsedEndDate;

  switch (zoom) {
    case 2: {
      parsedResourceStartDate = gridDayjs(resourceStartDate);
      parsedResourceEndDate = gridDayjs(resourceEndDate);
      parsedStartDate = gridDayjs(startDate).hour(rangeStartHour).minute(0);
      parsedEndDate = gridDayjs(endDate).hour(rangeEndHour).minute(0);
      break;
    }
    default: {
      parsedResourceStartDate = gridDayjs(resourceStartDate).hour(0).minute(0);
      parsedResourceEndDate = gridDayjs(resourceEndDate).hour(23).minute(59);
      parsedStartDate = startDate;
      parsedEndDate = endDate;
      break;
    }
  }

  return {
    ...getTileXAndWidth(
      { startDate: parsedResourceStartDate, endDate: parsedResourceEndDate },
      { startDate: parsedStartDate, endDate: parsedEndDate },
      zoom
    ),
    y
  };
};
