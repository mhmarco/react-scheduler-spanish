import { ThemeProvider } from "styled-components";
import {
  forwardRef,
  useLayoutEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
  MutableRefObject
} from "react";
import { gridDayjs, gridNow, setGridNow } from "@/utils/gridTime";
import { Calendar } from "@/components";
import Overview from "@/components/Overview/Overview";
import CalendarProvider, { useCalendar } from "@/context/CalendarProvider";
import LocaleProvider from "@/context/LocaleProvider";
import { darkTheme, GlobalStyle, theme } from "@/styles";
import { tilePulseContext } from "@/context/TilePulseProvider";
import { Config, SchedulerCategory, SchedulerData, TilePulse, ZoomLevel } from "@/types/global";
import { outsideWrapperId, schedulerBodyId } from "@/constants";
import { isAvailableZoom } from "@/types/guards";
import { EventDropData, EventDragData, DraggableConfig } from "@/hooks/types";
import { useTilePulseState } from "@/hooks/useTilePulseState";
import { SchedulerProps, SchedulerRef } from "./types";
import { StyledBody, StyledInnerWrapper, StyledOutsideWrapper } from "./styles";

type SchedulerContentProps = {
  data: SchedulerData;
  baseData?: SchedulerData;
  categories?: SchedulerCategory[];
  onTileClick?: SchedulerProps["onTileClick"];
  onTileContextMenu?: SchedulerProps["onTileContextMenu"];
  topBarWidth: number;
  onItemClick?: SchedulerProps["onItemClick"];
  toggleTheme: () => void;
  onEventDrop?: (dropData: EventDropData) => Promise<boolean> | boolean;
  onEventDrag?: (dragData: EventDragData) => void;
  draggableConfig?: DraggableConfig;
  schedulerRef: MutableRefObject<SchedulerRef | null>;
  onTimeRangeSelect?: SchedulerProps["onTimeRangeSelect"];
  onMultiTimeRangeSelect?: SchedulerProps["onMultiTimeRangeSelect"];
  clickToAddConfig?: SchedulerProps["clickToAddConfig"];
};

const SchedulerContent = ({
  data,
  baseData,
  categories,
  onTileClick,
  onTileContextMenu,
  topBarWidth,
  onItemClick,
  toggleTheme,
  onEventDrop,
  onEventDrag,
  draggableConfig,
  schedulerRef,
  onTimeRangeSelect,
  onMultiTimeRangeSelect,
  clickToAddConfig
}: SchedulerContentProps) => {
  const { goToDate, handleGoToday, zoomIn, zoomOut, zoom } = useCalendar();
  const { pulses, pulseTiles } = useTilePulseState();

  useImperativeHandle(
    schedulerRef,
    () => ({
      goToDate,
      goToToday: handleGoToday,
      setZoom: (newZoom: ZoomLevel) => {
        if (!isAvailableZoom(newZoom)) return;
        const diff = newZoom - zoom;
        if (diff > 0) {
          for (let i = 0; i < diff; i++) zoomIn();
        } else {
          for (let i = 0; i < Math.abs(diff); i++) zoomOut();
        }
      },
      pulseTiles
    }),
    [goToDate, handleGoToday, zoom, zoomIn, zoomOut, pulseTiles]
  );

  return (
    <tilePulseContext.Provider value={pulses}>
      <Calendar
        data={data}
        baseData={baseData}
        categories={categories}
        onTileClick={onTileClick}
        onTileContextMenu={onTileContextMenu}
        topBarWidth={topBarWidth}
        onItemClick={onItemClick}
        toggleTheme={toggleTheme}
        onEventDrop={onEventDrop}
        onEventDrag={onEventDrag}
        draggableConfig={draggableConfig}
        onTimeRangeSelect={onTimeRangeSelect}
        onMultiTimeRangeSelect={onMultiTimeRangeSelect}
        clickToAddConfig={clickToAddConfig}
      />
    </tilePulseContext.Provider>
  );
};

const Scheduler = forwardRef<SchedulerRef, SchedulerProps>(function Scheduler(
  {
    data,
    categories,
    baseData,
    config,
    startDate,
    onRangeChange,
    onTileClick,
    onTileContextMenu,
    handleToggleDisplayActiveUnits,
    onClearFilterData,
    toolbarActions,
    onItemClick,
    isLoading,
    onEventDrop,
    onEventDrag,
    draggableConfig,
    onTimeRangeSelect,
    onMultiTimeRangeSelect,
    clickToAddConfig,
    now
  },
  ref
) {
  setGridNow(now);
  const appConfig: Config = useMemo(
    () => ({
      zoom: 0,
      filterButtonState: 1,
      includeTakenHoursOnWeekendsInDayView: false,
      hourFormat: "12h",
      showTooltip: true,
      showTopbar: true,
      showLegend: true,
      translations: undefined,
      ...config
    }),
    [config]
  );

  const outsideWrapperRef = useRef<HTMLDivElement>(null);
  const schedulerRef = useRef<SchedulerRef | null>(null);
  const [topBarWidth, setTopBarWidth] = useState(outsideWrapperRef.current?.clientWidth);
  const defaultStartDate = useMemo(() => (startDate ? gridDayjs(startDate) : gridNow()), [startDate]);
  const [themeMode, setThemeMode] = useState<"light" | "dark">(appConfig.defaultTheme ?? "light");
  const toggleTheme = () => {
    themeMode === "light" ? setThemeMode("dark") : setThemeMode("light");
  };

  const currentTheme = themeMode === "light" ? theme : darkTheme;
  const customColors = appConfig.theme ? appConfig.theme[currentTheme.mode] : {};
  const mergedTheme = {
    ...currentTheme,
    colors: {
      ...currentTheme.colors,
      ...customColors
    }
  };

  // Forward the internal ref to the external ref
  useImperativeHandle(
    ref,
    () => ({
      goToDate: (date: Date | string | number) => schedulerRef.current?.goToDate(date),
      goToToday: () => schedulerRef.current?.goToToday(),
      setZoom: (zoom: ZoomLevel) => schedulerRef.current?.setZoom(zoom),
      pulseTiles: (pulses: TilePulse[]) => schedulerRef.current?.pulseTiles(pulses) ?? []
    }),
    []
  );

  // Measure width in a layout effect (before paint) so the pinned toolbar never paints one frame at 0 width and then
  // snaps to full — the "strange resize" seen on every mount, incl. each Vista Diaria → Planner switch.
  useLayoutEffect(() => {
    const handleResize = () => {
      if (outsideWrapperRef.current) {
        setTopBarWidth(outsideWrapperRef.current.clientWidth);
      }
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    // The pinned Topbar/Legend strip is sized to the EXACT wrapper width, so it must track layout-driven width changes
    // that never fire a window resize — entering CSS fullscreen, or the side panel collapsing. Without this the strip
    // stays at its old (narrower) width and leaves an uncovered gap on the right that scrolled events show through.
    let ro: ResizeObserver | undefined;
    const el = outsideWrapperRef.current;
    if (el && typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(handleResize);
      ro.observe(el);
    }

    return () => {
      window.removeEventListener("resize", handleResize);
      ro?.disconnect();
    };
  }, []);

  return (
    <>
      <GlobalStyle />
      <ThemeProvider theme={mergedTheme}>
        <LocaleProvider lang={appConfig.lang} translations={appConfig.translations}>
          <CalendarProvider
            data={data}
            isLoading={!!isLoading}
            config={appConfig}
            onRangeChange={onRangeChange}
            defaultStartDate={defaultStartDate}
            handleToggleDisplayActiveUnits={handleToggleDisplayActiveUnits}
            onClearFilterData={onClearFilterData}
            toolbarActions={toolbarActions}>
            <StyledBody id={schedulerBodyId}>
            <StyledOutsideWrapper
              showScroll={!!data.length}
              $footer={appConfig.showOverview !== false && !!data.length}
              id={outsideWrapperId}
              ref={outsideWrapperRef}>
              <StyledInnerWrapper>
                <SchedulerContent
                  data={data}
                  baseData={baseData}
                  categories={categories}
                  onTileClick={onTileClick}
                  onTileContextMenu={onTileContextMenu}
                  topBarWidth={topBarWidth ?? 0}
                  onItemClick={onItemClick}
                  toggleTheme={toggleTheme}
                  onEventDrop={onEventDrop}
                  onEventDrag={onEventDrag}
                  draggableConfig={draggableConfig}
                  schedulerRef={schedulerRef}
                  onTimeRangeSelect={onTimeRangeSelect}
                  onMultiTimeRangeSelect={onMultiTimeRangeSelect}
                  clickToAddConfig={clickToAddConfig}
                />
              </StyledInnerWrapper>
            </StyledOutsideWrapper>
            {appConfig.showOverview !== false && !!data.length && <Overview />}
            </StyledBody>
          </CalendarProvider>
        </LocaleProvider>
      </ThemeProvider>
    </>
  );
});

export default Scheduler;
