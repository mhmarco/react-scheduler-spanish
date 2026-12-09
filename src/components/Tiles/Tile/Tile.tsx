import { CSSProperties, FC, ReactNode, useRef } from "react";
import { useTheme } from "styled-components";
import { gridDayjs } from "@/utils/gridTime";
import { useCalendar } from "@/context/CalendarProvider";
import { formatTimeOfDay } from "@/utils/formatTimeOfDay";
import { getDatesRange } from "@/utils/getDatesRange";
import { getTileProperties } from "@/utils/getTileProperties";
import { getTileTextColor } from "@/utils/getTileTextColor";
import { ReservationType } from "@/types/global";
import { TileIcon } from "./icons";
import { READINESS, tilePulseColor } from "./readiness";
import {
  StyledTileWrapper,
  StyledNt,
  StyledNtRow,
  StyledNtIco,
  StyledNtTitle,
  StyledNtClient,
  StyledNtBkCorner,
  StyledNtMeta,
  StyledTileTR,
  StyledDotWrap,
  StyledSubPill,
  StyledNtXs,
  StyledXsTime,
  StyledGhostTile,
  StyledGhostBody,
  StyledGhostTitle,
  StyledGhostCap,
  StyledGhostBadge,
  StyledLeaveTag,
  StyledPulseOutline,
  StyledPulseStatus
} from "./styles";
import { TileProps } from "./types";

// Multi-day tiles always render the full info stack (title / booking·client / driver) and let text truncate, so
// nothing is dropped on narrow tiles. One-day tiles show both time chips once past this width.
const TIMES_MIN = 34;

const Tile: FC<TileProps> = ({
  row,
  data,
  zoom,
  isSubcontract = false,
  onTileClick,
  onTileContextMenu,
  onDragStart,
  isDragging = false,
  isDraggable = true,
  yOffset = 0,
  exiting = false,
  highlighted = false,
  dimmed = false,
  leaving = false,
  ghost = false,
  ghostBadge = "",
  pulse
}) => {
  const { date, config } = useCalendar();
  const hourFormat = config.hourFormat ?? "12h";
  const datesRange = getDatesRange(date, zoom);
  const { y, x, width } = getTileProperties(
    row,
    datesRange.startDate,
    datesRange.endDate,
    data.startDate,
    data.endDate,
    zoom
  );

  const { colors } = useTheme();
  const mouseDownPos = useRef<{ x: number; y: number } | null>(null);

  const isSameDay = gridDayjs(data.startDate).isSame(gridDayjs(data.endDate), "day");
  const isTour = data.eventType === ReservationType.Tour;
  const isTransfer = data.eventType === ReservationType.Transfer;
  const isOneDayEvent = isSameDay && (isTour || isTransfer);

  // Focus-mode GHOST: a translucent-green, non-interactive preview of the gira landing on the target unit. Positioned
  // identically to a real tile (same getTileProperties), so it lands pixel-exact in the freed slot.
  if (ghost) {
    return (
      <StyledGhostTile style={{ left: `${x}px`, top: `${y + yOffset}px`, width: `${width}px` }}>
        <StyledGhostBody>
          <StyledGhostTitle>
            <TileIcon name={isTransfer ? "transfer" : "tour"} />
            {data.title}
          </StyledGhostTitle>
          <StyledGhostCap>
            <TileIcon name="check" strokeWidth={2.6} />
            flota propia
          </StyledGhostCap>
        </StyledGhostBody>
        {ghostBadge && <StyledGhostBadge>{ghostBadge}</StyledGhostBadge>}
      </StyledGhostTile>
    );
  }

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    mouseDownPos.current = { x: e.clientX, y: e.clientY };
    if (isDraggable && onDragStart) {
      e.preventDefault();
      onDragStart(data, e);
    }
  };

  const handleContextMenu = (e: React.MouseEvent) => {
    if (!onTileContextMenu) return;
    e.preventDefault();
    onTileContextMenu(data, { x: e.clientX, y: e.clientY });
  };

  const handleClick = (e: React.MouseEvent) => {
    if (mouseDownPos.current) {
      const deltaX = Math.abs(e.clientX - mouseDownPos.current.x);
      const deltaY = Math.abs(e.clientY - mouseDownPos.current.y);
      if (Math.sqrt(deltaX * deltaX + deltaY * deltaY) <= 5) onTileClick?.(data);
      mouseDownPos.current = null;
    } else {
      onTileClick?.(data);
    }
  };

  const wrapperStyle = {
    left: `${x}px`,
    top: `${y + yOffset}px`,
    backgroundColor: `${data.bgColor ?? colors.defaultTile}`,
    width: `${width}px`,
    color: getTileTextColor(data.bgColor ?? "")
  };

  // Status chrome (§22.2): a top-right cluster — SUB pill for subcontract tiles, or a white dot-wrap with a
  // coloured status icon for in-house tiles.
  const rd = !isSubcontract && data.readiness ? READINESS[data.readiness] : null;
  const unconfirmedSub = isSubcontract && data.subcontractConfirmed === false;

  const pulseDelay = pulse ? ({ "--pulse-delay": `${pulse.delayMs}ms` } as CSSProperties) : undefined;
  const pulseColor = pulse ? tilePulseColor(pulse.kind, isSubcontract ? undefined : data.readiness) : "";
  // Keyed on the shown status as well: the new status usually lands a render after the pulse starts, and the pop
  // has to replay with it rather than with the status it replaced.
  const pulsed = (status: ReactNode) =>
    pulse ? (
      <StyledPulseStatus
        key={`${pulse.key}-${data.readiness ?? ""}-${String(data.subcontractConfirmed)}`}
        $color={pulseColor}
        style={pulseDelay}>
        {status}
      </StyledPulseStatus>
    ) : (
      status
    );

  const wrapper = (children: React.ReactNode) => (
    <StyledTileWrapper
      data-segment-id={data.segmentId}
      style={wrapperStyle}
      onClick={handleClick}
      onMouseDown={handleMouseDown}
      onContextMenu={handleContextMenu}
      onDragStart={(e) => e.preventDefault()}
      isDraggable={isDraggable}
      isDragging={isDragging}
      $unconfirmed={unconfirmedSub}
      $exiting={exiting}
      $highlighted={highlighted}
      $dimmed={dimmed}
      $leaving={leaving}
      $pulsing={!!pulse}>
      {pulse && <StyledPulseOutline key={pulse.key} $color={pulseColor} style={pulseDelay} aria-hidden />}
      {leaving && <StyledLeaveTag>Sub</StyledLeaveTag>}
      {children}
    </StyledTileWrapper>
  );

  // One-day: type icon over start/end time chips. Same top-right status cluster as multi-day (SUB pill or a white
  // dot-wrap with the coloured status icon), sized down for the small tile.
  if (isOneDayEvent) {
    return wrapper(
      <>
        {(isSubcontract || rd) && (
          <StyledTileTR $sm>
            {pulsed(
              isSubcontract ? (
                <StyledSubPill>SUB</StyledSubPill>
              ) : (
                rd && (
                  <StyledDotWrap $sm style={{ color: rd.color }}>
                    <TileIcon name={rd.icon} strokeWidth={rd.icon === "check" ? 2.6 : 2.2} />
                  </StyledDotWrap>
                )
              )
            )}
          </StyledTileTR>
        )}
        <StyledNtXs $transfer={isTransfer}>
          <TileIcon name={isTransfer ? "transfer" : "sun"} strokeWidth={2.4} />
          {width >= TIMES_MIN && (
            <>
              <StyledXsTime>{formatTimeOfDay(data.startDate, hourFormat)}</StyledXsTime>
              {!isTransfer && <StyledXsTime $end>{formatTimeOfDay(data.endDate, hourFormat)}</StyledXsTime>}
            </>
          )}
        </StyledNtXs>
      </>
    );
  }

  // Multi-day: always show the full info stack (icon+title / booking·client / driver); narrow tiles truncate rather
  // than drop lines, so no information is hidden.
  return wrapper(
    <>
      <StyledTileTR>
        {(isSubcontract || rd) &&
          pulsed(
            isSubcontract ? (
              <StyledSubPill>SUB</StyledSubPill>
            ) : (
              rd && (
                <StyledDotWrap style={{ color: rd.color }}>
                  <TileIcon name={rd.icon} strokeWidth={rd.icon === "check" ? 2.6 : 2.2} />
                </StyledDotWrap>
              )
            )
          )}
      </StyledTileTR>
      {data.bookingNumber && <StyledNtBkCorner>{data.bookingNumber}</StyledNtBkCorner>}
      <StyledNt>
        <StyledNtRow $pad>
          <StyledNtIco>
            <TileIcon name={isTransfer ? "transfer" : "tour"} />
          </StyledNtIco>
          <StyledNtTitle>{data.title}</StyledNtTitle>
        </StyledNtRow>
        {data.subtitle && (
          <StyledNtRow>
            <StyledNtClient>{data.subtitle}</StyledNtClient>
          </StyledNtRow>
        )}
        {data.driver && (
          <StyledNtMeta>
            <TileIcon name="person" />
            {data.driver}
          </StyledNtMeta>
        )}
      </StyledNt>
    </>
  );
};

export default Tile;
