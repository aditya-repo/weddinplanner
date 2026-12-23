/**
 * Writes src/lib/muhurat-2027-moon.ts: the Moon's Nakshatra and sign during
 * every 2027 Vivah Muhurat. Run again if muhurat-2027-dates.ts changes:
 *   node scripts/build-muhurat-moon.mts
 */
import { writeFileSync } from "node:fs";
import { getKundli, Observer } from "@ishubhamx/panchangam-js";
import { vivahMuhurat2027 } from "../src/lib/muhurat-2027-dates.ts";

const NAMES = ["Ashwini", "Bharani", "Krittika", "Rohini", "Mrigashira", "Ardra", "Punarvasu", "Pushya", "Ashlesha", "Magha", "Purva Phalguni", "Uttara Phalguni", "Hasta", "Chitra", "Swati", "Vishakha", "Anuradha", "Jyeshtha", "Mula", "Purva Ashadha", "Uttara Ashadha", "Shravana", "Dhanishta", "Shatabhisha", "Purva Bhadrapada", "Uttara Bhadrapada", "Revati"];
const delhi = new Observer(28.6139, 77.209, 0);

const toMinutes = (clock: string, nextDay?: boolean) => {
  const [, h, m, half] = clock.match(/^(\d+):(\d+) (AM|PM)$/)!;
  return (Number(h) % 12) * 60 + Number(m) + (half === "PM" ? 720 : 0) + (nextDay ? 1440 : 0);
};

function moonAt(date: string, minute: number): [number, number] {
  const time = new Date(Date.parse(`${date}T00:00:00+05:30`) + minute * 60_000);
  const lon = getKundli(time, delhi, { timeZone: "Asia/Kolkata", shadbala: "simplified" }).planets.Moon.longitude;
  return [Math.floor(lon / (360 / 27)), Math.floor(lon / 30)];
}

const lines: string[] = [];
let mismatches = 0;
for (const day of vivahMuhurat2027) {
  const spans: number[][] = [];
  for (const w of day.windows) {
    const end = toMinutes(w.end, w.endNextDay);
    let from = toMinutes(w.start, w.startNextDay);
    let now = moonAt(day.date, from);
    for (let at = from; at < end; ) {
      const step = Math.min(at + 10, end);
      const later = moonAt(day.date, step);
      if (later.join() !== now.join()) {
        let change = at + 1;
        while (moonAt(day.date, change).join() === now.join()) change++;
        spans.push([from, change, ...now]);
        from = change;
        now = moonAt(day.date, change);
        at = change;
      } else at = step;
    }
    if (end > from) spans.push([from, end, ...now]);
  }
  // A star seen for only a minute or two is rounding at the edge of the muhurat.
  const kept = spans.filter(([a, b]) => b - a > 3);
  const stars = [...new Set(kept.map((s) => NAMES[s[2]]))];
  if (stars.join() !== day.nakshatras.join()) {
    mismatches++;
    console.log("check", day.date, "listed", day.nakshatras.join("/"), "calculated", stars.join("/"));
  }
  lines.push(`  "${day.date}": [${kept.map((s) => `[${s.join(", ")}]`).join(", ")}],`);
}

writeFileSync(
  new URL("../src/lib/muhurat-2027-moon.ts", import.meta.url),
  `/**
 * Made by scripts/build-muhurat-moon.mts; do not edit by hand.
 * For each 2027 muhurat: [from, to, nakshatra, moonSign]. Times are minutes
 * after midnight (IST) on that date, so more than 1440 is the next day.
 * Nakshatra counts from Ashwini = 0 and moonSign from Mesha = 0.
 */
export type MoonSpan = [from: number, to: number, nakshatra: number, moonSign: number];

export const muhuratMoon2027: Record<string, MoonSpan[]> = {
${lines.join("\n")}
};
`
);
console.log(lines.length, "dates written,", mismatches, "star mismatches");
