import { createContext } from "react";
import { gridNow } from "@/utils/gridTime";
import { CalendarContextType } from "./types";

export const calendarContext = createContext<CalendarContextType>({
  handleGoNext: () => {},
  handleScrollNext: () => {},
  handleGoPrev: () => {},
  handleScrollPrev: () => {},
  handleGoToday: () => {},
  goToDate: () => {},
  zoomIn: () => {},
  zoomOut: () => {},
  setZoom: () => {},
  toggleDisplayActiveUnits: () => {},
  updateTilesCoords: () => {},
  tilesCoords: [],
  zoom: 0,
  isNextZoom: false,
  isPrevZoom: false,
  date: gridNow(),
  jumpDate: null,
  isLoading: false,
  cols: 0,
  startDate: {
    hour: 0,
    dayName: "",
    dayOfMonth: 0,
    weekOfYear: 0,
    month: 0,
    monthName: "",
    isCurrentDay: false,
    isBusinessDay: false,
    year: 0
  },
  dayOfYear: 0,
  recordsThreshold: 0,
  config: {
    zoom: 0
  }
});
