/**
 * Ranks the 2027 Vivah Muhurat dates for one couple with four yes/no checks:
 * Tara Bala (birth star) and Chandra Bala (Moon sign), each for groom and bride.
 */
import { muhuratMoon2027 } from "../muhurat-2027-moon";

/** A birth star and Moon sign. More than one is possible when the birth time is unknown. */
export type BirthMoon = { nakshatra: number; rashi: number };

export type DateChecks = { groomStar: boolean; groomMoon: boolean; brideStar: boolean; brideMoon: boolean };

export type RankedDate = {
  /** ISO date, e.g. "2027-01-15" */
  date: string;
  /** Minutes after midnight IST; more than 1440 is the next day. */
  from: number;
  to: number;
  checks: DateChecks;
  /** How many of the four checks are favourable. */
  score: number;
};

/** Shorter than this and most ceremonies do not fit. */
export const MIN_MINUTES = 60;

/** Taras 1 (Janma), 3 (Vipat), 5 (Pratyari) and 7 (Vadha) are avoided. */
export function isTaraGood(birthStar: number, dayStar: number) {
  const tara = ((dayStar - birthStar + 27) % 27) % 9;
  return ![0, 2, 4, 6].includes(tara);
}

/** The Moon is favourable in the 1st, 3rd, 6th, 7th, 10th and 11th sign from the birth sign. */
export function isMoonGood(birthSign: number, daySign: number) {
  return [1, 3, 6, 7, 10, 11].includes(((daySign - birthSign + 12) % 12) + 1);
}

/** Every date with a long enough muhurat from `today` on, in date order, at its best time. */
export function rankWeddingDates(groom: BirthMoon[], bride: BirthMoon[], today: string): RankedDate[] {
  const ranked: RankedDate[] = [];

  for (const [date, spans] of Object.entries(muhuratMoon2027)) {
    if (date < today) continue;
    const options: RankedDate[] = [];

    for (const [from, to, star, sign] of spans) {
      // With an unknown birth time, a check passes only if it holds for every possibility.
      const checks: DateChecks = {
        groomStar: groom.every((b) => isTaraGood(b.nakshatra, star)),
        groomMoon: groom.every((b) => isMoonGood(b.rashi, sign)),
        brideStar: bride.every((b) => isTaraGood(b.nakshatra, star)),
        brideMoon: bride.every((b) => isMoonGood(b.rashi, sign)),
      };
      const last = options[options.length - 1];
      if (last && last.to === from && JSON.stringify(last.checks) === JSON.stringify(checks)) last.to = to;
      else options.push({ date, from, to, checks, score: Object.values(checks).filter(Boolean).length });
    }

    const best = options
      .filter((o) => o.to - o.from >= MIN_MINUTES)
      .sort((a, b) => b.score - a.score || b.to - b.from - (a.to - a.from))[0];
    if (best) ranked.push(best);
  }
  return ranked;
}
