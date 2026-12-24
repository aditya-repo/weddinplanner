/**
 * Kundli matching. Runs in the visitor's browser and is loaded only when the
 * form is submitted, so birth details are never sent to our server.
 */
import { getKundli, getMangalDoshaFactors, matchKundli, Observer, type Kundli } from "@ishubhamx/panchangam-js";
import type { BirthCity } from "./cities";
import type { BirthMoon } from "./wedding-dates";

export type BirthInput = {
  /** "YYYY-MM-DD" */
  date: string;
  /** "HH:MM", or null when the birth time is not known. */
  time: string | null;
  city: BirthCity;
};

/** "strong" is counted from the Lagna, "mild" only from the Moon or Venus. */
export type MangalStatus = "none" | "mild" | "strong" | "cancelled" | "unknown";

export type PersonResult = {
  rashi: number;
  nakshatra: number;
  pada: number;
  mangal: MangalStatus;
  /** Every birth star and sign possible that day; just one when the time is known. */
  possible: BirthMoon[];
};

export type MatchOutcome = {
  total: number;
  /** Set when a birth time is unknown and the score depends on it. */
  range: [number, number] | null;
  scores: number[];
  /** Both have the same Nadi, but a traditional exception gives full points. */
  nadiException: boolean;
  groom: PersonResult;
  bride: PersonResult;
};

const NAKSHATRA_SPAN = 360 / 27;

/** Local clock time at the birth place, as a UTC instant. */
export function birthInstant(date: string, time: string, timeZone: string): Date {
  const wall = Date.parse(`${date}T${time}:00Z`);
  const format = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
  });
  const offsetAt = (utc: number) => {
    const p = Object.fromEntries(format.formatToParts(utc).map((x) => [x.type, Number(x.value)]));
    return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - utc;
  };
  const firstGuess = wall - offsetAt(wall);
  return new Date(wall - offsetAt(firstGuess));
}

function chart(birth: BirthInput, time: string): Kundli {
  const { lat, lon, timeZone } = birth.city;
  return getKundli(birthInstant(birth.date, time, timeZone), new Observer(lat, lon, 0), {
    timeZone,
    shadbala: "simplified",
  });
}

function mangalStatus(kundli: Kundli, timeKnown: boolean): MangalStatus {
  // The Lagna changes about every two hours, so it needs the birth time.
  if (!timeKnown) return "unknown";
  const factors = getMangalDoshaFactors(kundli);
  if (factors.cancelled) return "cancelled";
  if (!factors.hasDosha) return "none";
  return factors.hits.some((h) => h.reference === "Lagna") ? "strong" : "mild";
}

function birthMoon(kundli: Kundli): BirthMoon {
  const moon = kundli.planets.Moon.longitude;
  return { nakshatra: Math.floor(moon / NAKSHATRA_SPAN), rashi: Math.floor(moon / 30) };
}

/** `samples` are the charts to consider: one, or the whole day when the time is unknown. */
function describe(kundli: Kundli, samples: Kundli[], timeKnown: boolean): PersonResult {
  const moon = kundli.planets.Moon.longitude;
  return {
    ...birthMoon(kundli),
    pada: Math.floor((moon % NAKSHATRA_SPAN) / (NAKSHATRA_SPAN / 4)) + 1,
    mangal: mangalStatus(kundli, timeKnown),
    possible: [...new Map(samples.map(birthMoon).map((b) => [`${b.nakshatra}-${b.rashi}`, b])).values()],
  };
}

/** Every two hours of the day, for a birth whose time is not known. */
const SAMPLE_TIMES = [...Array.from({ length: 12 }, (_, i) => `${String(i * 2).padStart(2, "0")}:00`), "23:59"];

export function matchCouple(groom: BirthInput, bride: BirthInput): MatchOutcome {
  const groomChart = chart(groom, groom.time ?? "12:00");
  const brideChart = chart(bride, bride.time ?? "12:00");
  const { ashtakoot } = matchKundli(groomChart, brideChart);

  const grooms = groom.time ? [groomChart] : SAMPLE_TIMES.map((t) => chart(groom, t));
  const brides = bride.time ? [brideChart] : SAMPLE_TIMES.map((t) => chart(bride, t));
  let range: MatchOutcome["range"] = null;
  if (!groom.time || !bride.time) {
    const totals = grooms.flatMap((g) => brides.map((b) => matchKundli(g, b).ashtakoot.totalScore));
    const [low, high] = [Math.min(...totals), Math.max(...totals)];
    if (low !== high) range = [low, high];
  }

  return {
    total: ashtakoot.totalScore,
    range,
    scores: ashtakoot.kootas.map((k) => k.score),
    nadiException: Boolean(ashtakoot.kootas[7].nadiException),
    groom: describe(groomChart, grooms, Boolean(groom.time)),
    bride: describe(brideChart, brides, Boolean(bride.time)),
  };
}

export type MangalReference = "Lagna" | "Moon" | "Venus";
export type BirthReading = PersonResult & {
  /** The house Mars is in, counted from each reference. Null when the time is unknown. */
  marsHouses: { reference: MangalReference; house: number; counts: boolean }[] | null;
};

const MANGAL_HOUSES = [1, 2, 4, 7, 8, 12];

/** One person's Moon sign, birth star and Mangal Dosha. */
export function readBirth(birth: BirthInput): BirthReading {
  const main = chart(birth, birth.time ?? "12:00");
  const samples = birth.time ? [main] : SAMPLE_TIMES.map((t) => chart(birth, t));
  const sign = (longitude: number) => Math.floor(longitude / 30);
  const mars = sign(main.planets.Mars.longitude);
  const houseFrom = (reference: MangalReference) => {
    const from = reference === "Lagna" ? main.ascendant.longitude : main.planets[reference].longitude;
    const house = ((mars - sign(from) + 12) % 12) + 1;
    return { reference, house, counts: MANGAL_HOUSES.includes(house) };
  };
  return {
    ...describe(main, samples, Boolean(birth.time)),
    marsHouses: birth.time ? (["Lagna", "Moon", "Venus"] as const).map(houseFrom) : null,
  };
}
