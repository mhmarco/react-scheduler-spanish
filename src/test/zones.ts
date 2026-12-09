// Browser zones the grid must not depend on: Costa Rica, a viewer east of UTC, Chile's midnight daylight saving, the
// Mexican border's 02:00 one, the furthest zone ahead of UTC and UTC itself.
export const browserZones = [
  "America/Costa_Rica",
  "Europe/Madrid",
  "America/Santiago",
  "America/Tijuana",
  "Pacific/Kiritimati",
  "UTC"
] as const;

export const inBrowserZone = <T>(zone: string, run: () => T): T => {
  const before = process.env.TZ;
  process.env.TZ = zone;
  if (Intl.DateTimeFormat().resolvedOptions().timeZone !== zone) {
    throw new Error(`The test runner did not switch to ${zone}: run zone tests in the child_process pool.`);
  }
  try {
    return run();
  } finally {
    if (before === undefined) delete process.env.TZ;
    else process.env.TZ = before;
  }
};

export const utc = (y: number, m: number, d: number, h = 0, min = 0, s = 0, ms = 0): Date =>
  new Date(Date.UTC(y, m - 1, d, h, min, s, ms));
