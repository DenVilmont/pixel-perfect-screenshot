import { describe, expect, it } from "vitest";

import { isAnnouncementVisible, type Announcement } from "@/lib/announcements";

const base: Announcement = {
  id: "a",
  title: "Cierre",
  message: "Cerrado",
  start: "2026-12-24",
  end: "2026-12-31",
  active: true,
};

describe("announcements", () => {
  it("shows an active announcement during its period", () => {
    expect(isAnnouncementVisible(base, new Date("2026-12-27T10:00:00Z"))).toBe(true);
  });

  it("hides an inactive announcement even during its period", () => {
    expect(isAnnouncementVisible({ ...base, active: false }, new Date("2026-12-27T10:00:00Z"))).toBe(
      false,
    );
  });

  it("hides it before the start and after the end", () => {
    expect(isAnnouncementVisible(base, new Date("2026-12-20T10:00:00Z"))).toBe(false);
    expect(isAnnouncementVisible(base, new Date("2027-01-02T10:00:00Z"))).toBe(false);
  });

  it("uses Europe/Madrid time for the period limits", () => {
    // 22:30 UTC on 31 Dec is 23:30 in Madrid: still the last day.
    expect(isAnnouncementVisible(base, new Date("2026-12-31T22:30:00Z"))).toBe(true);
    // 23:30 UTC on 31 Dec is 00:30 on 1 Jan in Madrid: over.
    expect(isAnnouncementVisible(base, new Date("2026-12-31T23:30:00Z"))).toBe(false);
    // 23:30 UTC on 23 Dec is 00:30 on 24 Dec in Madrid: already started.
    expect(isAnnouncementVisible(base, new Date("2026-12-23T23:30:00Z"))).toBe(true);
  });

  it("honours a start and end time of day", () => {
    const timed = { ...base, start: "2026-12-24T14:00", end: "2026-12-24T18:00" };
    expect(isAnnouncementVisible(timed, new Date("2026-12-24T12:30:00Z"))).toBe(false);
    expect(isAnnouncementVisible(timed, new Date("2026-12-24T13:30:00Z"))).toBe(true);
    expect(isAnnouncementVisible(timed, new Date("2026-12-24T17:30:00Z"))).toBe(false);
  });
});
