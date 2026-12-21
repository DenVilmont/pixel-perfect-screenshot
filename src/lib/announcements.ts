export interface Announcement {
  id: string;
  title: string;
  message: string;
  /** "YYYY-MM-DD" or "YYYY-MM-DDTHH:mm", read as Europe/Madrid local time. */
  start: string;
  /** "YYYY-MM-DD" (inclusive, whole day) or "YYYY-MM-DDTHH:mm", Europe/Madrid. */
  end: string;
  active: boolean;
}

const formatter = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Europe/Madrid",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

/** Wall-clock time in Madrid as "YYYY-MM-DDTHH:mm", comparable as a string. */
export function madridTimestamp(now: Date): string {
  return formatter.format(now).replace(" ", "T");
}

function normalise(value: string, endOfDay: boolean): string {
  return value.includes("T") ? value.slice(0, 16) : `${value}T${endOfDay ? "23:59" : "00:00"}`;
}

export function isAnnouncementVisible(announcement: Announcement, now: Date): boolean {
  if (!announcement.active) return false;
  const current = madridTimestamp(now);
  return (
    current >= normalise(announcement.start, false) && current <= normalise(announcement.end, true)
  );
}

export function getVisibleAnnouncements(list: Announcement[], now: Date): Announcement[] {
  return list.filter((item) => isAnnouncementVisible(item, now));
}
