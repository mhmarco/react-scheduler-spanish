import { gridDayjs, gridNow } from "@/utils/gridTime";
import { Day } from "@/types/global";
import { Theme } from "@/styles";
import { boxHeight, zoom2ColumnWidth } from "@/constants";
import { getIsBusinessDay } from "../dates";
import { drawCell } from "./drawCell";
import { getSeparatorOffset } from "./getSeparatorOffset";

export const drawHourlyView = (
  ctx: CanvasRenderingContext2D,
  rows: number,
  cols: number,
  startDate: Day,
  theme: Theme,
  separatorRowIndices: number[] = []
) => {
  const date = gridDayjs(`${startDate.year}-${startDate.month + 1}-${startDate.dayOfMonth + 1}`);
  for (let i = 0; i < rows; i++) {
    const yOffset = getSeparatorOffset(i, separatorRowIndices);

    for (let j = 0; j <= cols; j++) {
      let hour;
      if (j === Math.floor(cols / 2)) {
        hour = gridNow();
      } else if (j > Math.floor(cols / 2)) {
        hour = gridNow().add(j - Math.floor(cols / 2), "hours");
      } else {
        hour = gridNow().subtract(Math.floor(cols / 2) - i, "hours");
      }
      const isCurrentHour = date.isSame(gridNow(), "day") && hour.isSame(gridNow(), "hour");
      drawCell(
        ctx,
        j * zoom2ColumnWidth + zoom2ColumnWidth / 2 - 0.5,
        i * boxHeight + yOffset,
        zoom2ColumnWidth,
        getIsBusinessDay(hour),
        isCurrentHour,
        theme
      );
    }
  }
};
