// A service with no length (a transfer: start equals end) overlaps a selection that contains it, ends included, so a
// transfer at the clicked day's first minute is a conflict; anything with a length overlaps when the ranges cross.
export const selectionOverlaps = (
  selStart: number,
  selEnd: number,
  eventStart: number,
  eventEnd: number
): boolean =>
  eventStart === eventEnd
    ? eventStart >= selStart && eventStart <= selEnd
    : selStart < eventEnd && selEnd > eventStart;
