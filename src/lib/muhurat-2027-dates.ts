/**
 * Vivah muhurat for 2027, New Delhi (IST). Static data: nothing is calculated
 * when a page is served.
 *
 * Calculated with @ishubhamx/panchangam-js 4.0.0 (Lahiri ayanamsa) and checked
 * against Drik Panchang's New Delhi list on 23 December 2026. Where the two end
 * a muhurat at different times, the earlier end is used. 8 May and 1 July are
 * left out because only one of the two sources lists them.
 *
 * A date runs from sunrise to the next sunrise, so some times fall after
 * midnight (startNextDay / endNextDay).
 */
export type MuhuratWindow = {
  start: string;
  startNextDay?: boolean;
  end: string;
  endNextDay?: boolean;
  minutes: number;
};

export type MuhuratDate = {
  /** ISO date, e.g. "2027-01-15" */
  date: string;
  nakshatras: string[];
  tithis: string[];
  windows: MuhuratWindow[];
};

export const vivahMuhurat2027: MuhuratDate[] = [
  { date: "2027-01-15", nakshatras: ["Revati"], tithis: ["Saptami"], windows: [{ start: "7:16 AM", end: "2:13 PM", minutes: 417 }] },
  { date: "2027-01-18", nakshatras: ["Rohini"], tithis: ["Ekadashi"], windows: [{ start: "9:06 PM", end: "9:12 PM", minutes: 6 }] },
  { date: "2027-01-19", nakshatras: ["Rohini", "Mrigashira"], tithis: ["Dwadashi", "Trayodashi"], windows: [{ start: "7:50 AM", end: "7:14 AM", endNextDay: true, minutes: 1404 }] },
  { date: "2027-01-20", nakshatras: ["Mrigashira"], tithis: ["Trayodashi"], windows: [{ start: "7:15 AM", end: "4:17 PM", minutes: 542 }] },
  { date: "2027-01-24", nakshatras: ["Magha"], tithis: ["Tritiya"], windows: [{ start: "10:18 AM", end: "9:30 PM", minutes: 672 }] },
  { date: "2027-01-26", nakshatras: ["Uttara Phalguni", "Hasta"], tithis: ["Panchami", "Shashthi"], windows: [{ start: "8:19 PM", end: "7:11 AM", endNextDay: true, minutes: 652 }] },
  { date: "2027-01-27", nakshatras: ["Hasta"], tithis: ["Shashthi"], windows: [{ start: "7:12 AM", end: "11:56 PM", minutes: 1004 }] },
  { date: "2027-01-30", nakshatras: ["Anuradha"], tithis: ["Navami"], windows: [{ start: "3:56 AM", startNextDay: true, end: "7:10 AM", endNextDay: true, minutes: 194 }] },
  { date: "2027-01-31", nakshatras: ["Anuradha"], tithis: ["Dashami"], windows: [{ start: "7:11 AM", end: "7:34 PM", minutes: 743 }] },
  { date: "2027-02-02", nakshatras: ["Mula"], tithis: ["Dwadashi"], windows: [{ start: "5:48 PM", end: "7:08 AM", endNextDay: true, minutes: 800 }] },
  { date: "2027-02-03", nakshatras: ["Mula"], tithis: ["Dwadashi"], windows: [{ start: "7:09 AM", end: "12:26 PM", minutes: 317 }] },
  { date: "2027-02-09", nakshatras: ["Uttara Bhadrapada"], tithis: ["Chaturthi"], windows: [{ start: "3:41 AM", startNextDay: true, end: "7:03 AM", endNextDay: true, minutes: 202 }] },
  { date: "2027-02-10", nakshatras: ["Uttara Bhadrapada", "Revati"], tithis: ["Chaturthi", "Panchami"], windows: [{ start: "7:04 AM", end: "2:46 PM", minutes: 462 }, { start: "3:05 AM", startNextDay: true, end: "7:03 AM", endNextDay: true, minutes: 238 }] },
  { date: "2027-02-11", nakshatras: ["Revati"], tithis: ["Panchami"], windows: [{ start: "7:04 AM", end: "11:33 PM", minutes: 989 }] },
  { date: "2027-02-14", nakshatras: ["Rohini"], tithis: ["Navami"], windows: [{ start: "4:47 AM", startNextDay: true, end: "6:59 AM", endNextDay: true, minutes: 132 }] },
  { date: "2027-02-15", nakshatras: ["Rohini"], tithis: ["Navami"], windows: [{ start: "7:00 AM", end: "12:33 PM", minutes: 333 }] },
  { date: "2027-02-21", nakshatras: ["Magha"], tithis: ["Pratipada"], windows: [{ start: "11:28 AM", end: "1:51 PM", minutes: 143 }] },
  { date: "2027-02-22", nakshatras: ["Uttara Phalguni"], tithis: ["Dwitiya", "Tritiya"], windows: [{ start: "11:55 AM", end: "4:59 AM", endNextDay: true, minutes: 1024 }] },
  { date: "2027-02-25", nakshatras: ["Swati"], tithis: ["Panchami", "Shashthi"], windows: [{ start: "9:34 AM", end: "6:49 AM", endNextDay: true, minutes: 1275 }] },
  { date: "2027-02-26", nakshatras: ["Swati"], tithis: ["Shashthi"], windows: [{ start: "6:50 AM", end: "10:13 AM", minutes: 203 }] },
  { date: "2027-02-27", nakshatras: ["Anuradha"], tithis: ["Ashtami"], windows: [{ start: "10:09 PM", end: "6:47 AM", endNextDay: true, minutes: 518 }] },
  { date: "2027-02-28", nakshatras: ["Anuradha"], tithis: ["Ashtami"], windows: [{ start: "6:48 AM", end: "1:47 PM", minutes: 419 }] },
  { date: "2027-03-01", nakshatras: ["Mula"], tithis: ["Navami", "Dashami"], windows: [{ start: "11:12 PM", end: "6:45 AM", endNextDay: true, minutes: 453 }] },
  { date: "2027-03-02", nakshatras: ["Mula"], tithis: ["Dashami"], windows: [{ start: "6:46 AM", end: "3:24 PM", minutes: 518 }] },
  { date: "2027-03-03", nakshatras: ["Uttara Ashadha"], tithis: ["Ekadashi"], windows: [{ start: "1:07 AM", startNextDay: true, end: "6:43 AM", endNextDay: true, minutes: 336 }] },
  { date: "2027-03-04", nakshatras: ["Uttara Ashadha"], tithis: ["Dwadashi"], windows: [{ start: "6:44 AM", end: "1:35 AM", endNextDay: true, minutes: 1131 }] },
  { date: "2027-03-09", nakshatras: ["Uttara Bhadrapada"], tithis: ["Pratipada", "Dwitiya"], windows: [{ start: "9:59 AM", end: "6:37 AM", endNextDay: true, minutes: 1238 }] },
  { date: "2027-03-10", nakshatras: ["Uttara Bhadrapada", "Revati"], tithis: ["Dwitiya", "Tritiya"], windows: [{ start: "6:38 AM", end: "5:15 AM", endNextDay: true, minutes: 1357 }] },
  { date: "2027-03-14", nakshatras: ["Rohini"], tithis: ["Saptami"], windows: [{ start: "5:11 PM", end: "6:31 AM", endNextDay: true, minutes: 800 }] },
  { date: "2027-04-18", nakshatras: ["Uttara Phalguni"], tithis: ["Dwadashi", "Trayodashi"], windows: [{ start: "6:06 AM", end: "9:58 PM", minutes: 952 }] },
  { date: "2027-04-19", nakshatras: ["Hasta"], tithis: ["Chaturdashi"], windows: [{ start: "7:45 PM", end: "4:40 AM", endNextDay: true, minutes: 535 }] },
  { date: "2027-04-21", nakshatras: ["Swati"], tithis: ["Pratipada", "Dwitiya"], windows: [{ start: "4:11 PM", end: "4:44 AM", endNextDay: true, minutes: 753 }] },
  { date: "2027-04-23", nakshatras: ["Anuradha"], tithis: ["Tritiya", "Chaturthi"], windows: [{ start: "2:14 PM", end: "3:54 PM", minutes: 100 }, { start: "4:22 AM", startNextDay: true, end: "5:47 AM", endNextDay: true, minutes: 85 }] },
  { date: "2027-04-24", nakshatras: ["Anuradha"], tithis: ["Chaturthi"], windows: [{ start: "5:48 AM", end: "6:57 AM", minutes: 69 }] },
  { date: "2027-04-25", nakshatras: ["Mula"], tithis: ["Panchami"], windows: [{ start: "3:34 PM", end: "5:45 AM", endNextDay: true, minutes: 851 }] },
  { date: "2027-04-26", nakshatras: ["Mula"], tithis: ["Panchami", "Shashthi"], windows: [{ start: "5:46 AM", end: "11:30 AM", minutes: 344 }] },
  { date: "2027-04-27", nakshatras: ["Uttara Ashadha"], tithis: ["Saptami"], windows: [{ start: "11:14 PM", end: "5:43 AM", endNextDay: true, minutes: 389 }] },
  { date: "2027-04-28", nakshatras: ["Uttara Ashadha"], tithis: ["Saptami", "Ashtami"], windows: [{ start: "5:44 AM", end: "5:30 PM", minutes: 706 }] },
  { date: "2027-05-04", nakshatras: ["Revati"], tithis: ["Trayodashi"], windows: [{ start: "4:15 PM", end: "7:31 PM", minutes: 196 }] },
  { date: "2027-05-07", nakshatras: ["Rohini"], tithis: ["Dwitiya"], windows: [{ start: "11:43 PM", end: "5:35 AM", endNextDay: true, minutes: 352 }] },
  { date: "2027-05-09", nakshatras: ["Mrigashira"], tithis: ["Tritiya", "Chaturthi"], windows: [{ start: "5:35 AM", end: "7:43 PM", minutes: 848 }] },
  { date: "2027-05-13", nakshatras: ["Magha"], tithis: ["Ashtami", "Navami"], windows: [{ start: "7:25 PM", end: "5:31 AM", endNextDay: true, minutes: 606 }] },
  { date: "2027-05-14", nakshatras: ["Magha"], tithis: ["Navami"], windows: [{ start: "5:32 AM", end: "8:50 AM", minutes: 198 }] },
  { date: "2027-05-15", nakshatras: ["Uttara Phalguni"], tithis: ["Dashami", "Ekadashi"], windows: [{ start: "12:01 PM", end: "4:30 AM", endNextDay: true, minutes: 989 }] },
  { date: "2027-05-16", nakshatras: ["Hasta"], tithis: ["Dwadashi"], windows: [{ start: "2:43 AM", startNextDay: true, end: "5:29 AM", endNextDay: true, minutes: 166 }] },
  { date: "2027-05-17", nakshatras: ["Hasta"], tithis: ["Dwadashi"], windows: [{ start: "5:30 AM", end: "11:29 AM", minutes: 359 }] },
  { date: "2027-05-18", nakshatras: ["Swati"], tithis: ["Chaturdashi"], windows: [{ start: "11:56 PM", end: "5:28 AM", endNextDay: true, minutes: 332 }] },
  { date: "2027-05-19", nakshatras: ["Swati"], tithis: ["Chaturdashi"], windows: [{ start: "5:29 AM", end: "12:19 PM", minutes: 410 }] },
  { date: "2027-05-20", nakshatras: ["Anuradha"], tithis: ["Pratipada"], windows: [{ start: "10:27 PM", end: "5:27 AM", endNextDay: true, minutes: 420 }] },
  { date: "2027-05-21", nakshatras: ["Anuradha"], tithis: ["Pratipada"], windows: [{ start: "5:28 AM", end: "2:51 PM", minutes: 563 }] },
  { date: "2027-05-22", nakshatras: ["Mula"], tithis: ["Tritiya"], windows: [{ start: "11:25 PM", end: "5:26 AM", endNextDay: true, minutes: 361 }] },
  { date: "2027-05-23", nakshatras: ["Mula"], tithis: ["Tritiya"], windows: [{ start: "5:27 AM", end: "7:41 AM", minutes: 134 }] },
  { date: "2027-05-24", nakshatras: ["Uttara Ashadha"], tithis: ["Panchami"], windows: [{ start: "10:08 PM", end: "5:25 AM", endNextDay: true, minutes: 437 }] },
  { date: "2027-05-25", nakshatras: ["Uttara Ashadha"], tithis: ["Panchami"], windows: [{ start: "5:26 AM", end: "1:12 AM", endNextDay: true, minutes: 1186 }] },
  { date: "2027-05-30", nakshatras: ["Uttara Bhadrapada"], tithis: ["Dashami"], windows: [{ start: "11:33 AM", end: "9:55 PM", minutes: 622 }] },
  { date: "2027-05-31", nakshatras: ["Uttara Bhadrapada", "Revati"], tithis: ["Ekadashi"], windows: [{ start: "10:03 AM", end: "5:23 AM", endNextDay: true, minutes: 1160 }] },
  { date: "2027-06-01", nakshatras: ["Revati"], tithis: ["Ekadashi"], windows: [{ start: "5:24 AM", end: "6:46 AM", minutes: 82 }] },
  { date: "2027-06-05", nakshatras: ["Mrigashira"], tithis: ["Pratipada"], windows: [{ start: "11:36 AM", end: "12:10 PM", minutes: 34 }] },
  { date: "2027-06-09", nakshatras: ["Magha"], tithis: ["Shashthi"], windows: [{ start: "1:25 AM", startNextDay: true, end: "5:22 AM", endNextDay: true, minutes: 237 }] },
  { date: "2027-06-10", nakshatras: ["Magha"], tithis: ["Shashthi", "Saptami"], windows: [{ start: "5:23 AM", end: "3:24 PM", minutes: 601 }] },
  { date: "2027-06-11", nakshatras: ["Uttara Phalguni"], tithis: ["Ashtami", "Navami"], windows: [{ start: "5:28 PM", end: "5:22 AM", endNextDay: true, minutes: 714 }] },
  { date: "2027-06-12", nakshatras: ["Uttara Phalguni"], tithis: ["Navami"], windows: [{ start: "5:23 AM", end: "10:48 AM", minutes: 325 }] },
  { date: "2027-06-13", nakshatras: ["Hasta"], tithis: ["Dashami"], windows: [{ start: "9:06 AM", end: "5:00 PM", minutes: 474 }] },
  { date: "2027-06-15", nakshatras: ["Swati"], tithis: ["Dwadashi"], windows: [{ start: "6:47 AM", end: "6:23 PM", minutes: 696 }] },
  { date: "2027-06-16", nakshatras: ["Anuradha"], tithis: ["Trayodashi", "Chaturdashi"], windows: [{ start: "7:45 PM", end: "5:23 AM", endNextDay: true, minutes: 578 }] },
  { date: "2027-06-17", nakshatras: ["Anuradha"], tithis: ["Chaturdashi"], windows: [{ start: "5:24 AM", end: "9:30 PM", minutes: 966 }] },
  { date: "2027-06-19", nakshatras: ["Mula"], tithis: ["Pratipada"], windows: [{ start: "6:17 AM", end: "2:12 AM", endNextDay: true, minutes: 1195 }] },
  { date: "2027-06-20", nakshatras: ["Uttara Ashadha"], tithis: ["Dwitiya"], windows: [{ start: "5:05 AM", startNextDay: true, end: "5:23 AM", endNextDay: true, minutes: 18 }] },
  { date: "2027-06-21", nakshatras: ["Uttara Ashadha"], tithis: ["Dwitiya", "Tritiya"], windows: [{ start: "5:24 AM", end: "11:50 PM", minutes: 1106 }] },
  { date: "2027-06-26", nakshatras: ["Uttara Bhadrapada"], tithis: ["Saptami", "Ashtami"], windows: [{ start: "7:23 PM", end: "5:25 AM", endNextDay: true, minutes: 602 }] },
  { date: "2027-06-27", nakshatras: ["Uttara Bhadrapada", "Revati"], tithis: ["Ashtami", "Navami"], windows: [{ start: "5:26 AM", end: "5:25 AM", endNextDay: true, minutes: 1439 }] },
  { date: "2027-06-28", nakshatras: ["Revati"], tithis: ["Navami"], windows: [{ start: "5:26 AM", end: "11:45 AM", minutes: 379 }] },
  { date: "2027-07-07", nakshatras: ["Magha"], tithis: ["Panchami"], windows: [{ start: "6:45 PM", end: "11:58 PM", minutes: 313 }] },
  { date: "2027-07-08", nakshatras: ["Uttara Phalguni"], tithis: ["Shashthi"], windows: [{ start: "12:19 AM", startNextDay: true, end: "5:30 AM", endNextDay: true, minutes: 311 }] },
  { date: "2027-07-09", nakshatras: ["Uttara Phalguni"], tithis: ["Shashthi", "Saptami"], windows: [{ start: "5:31 AM", end: "6:16 PM", minutes: 765 }] },
  { date: "2027-07-11", nakshatras: ["Swati"], tithis: ["Navami"], windows: [{ start: "11:06 PM", end: "5:31 AM", endNextDay: true, minutes: 385 }] },
  { date: "2027-07-12", nakshatras: ["Swati"], tithis: ["Navami", "Dashami"], windows: [{ start: "5:32 AM", end: "11:56 PM", minutes: 1104 }] },
  { date: "2027-11-10", nakshatras: ["Uttara Bhadrapada"], tithis: ["Dwadashi"], windows: [{ start: "9:12 AM", end: "11:40 PM", minutes: 868 }] },
  { date: "2027-11-11", nakshatras: ["Revati"], tithis: ["Trayodashi"], windows: [{ start: "10:58 PM", end: "1:45 AM", endNextDay: true, minutes: 167 }] },
  { date: "2027-11-15", nakshatras: ["Rohini"], tithis: ["Dwitiya"], windows: [{ start: "3:22 PM", end: "6:00 AM", endNextDay: true, minutes: 878 }] },
  { date: "2027-11-16", nakshatras: ["Mrigashira"], tithis: ["Tritiya", "Chaturthi"], windows: [{ start: "6:45 AM", end: "4:43 PM", minutes: 598 }, { start: "3:43 AM", startNextDay: true, end: "4:42 AM", endNextDay: true, minutes: 59 }] },
  { date: "2027-11-20", nakshatras: ["Magha"], tithis: ["Ashtami"], windows: [{ start: "4:48 AM", startNextDay: true, end: "6:48 AM", endNextDay: true, minutes: 120 }] },
  { date: "2027-11-21", nakshatras: ["Magha"], tithis: ["Ashtami", "Navami"], windows: [{ start: "6:49 AM", end: "7:25 PM", minutes: 756 }] },
  { date: "2027-11-23", nakshatras: ["Uttara Phalguni", "Hasta"], tithis: ["Ekadashi"], windows: [{ start: "2:08 PM", end: "6:50 AM", endNextDay: true, minutes: 1002 }] },
  { date: "2027-11-24", nakshatras: ["Hasta"], tithis: ["Ekadashi", "Dwadashi"], windows: [{ start: "6:51 AM", end: "6:53 PM", minutes: 722 }] },
  { date: "2027-11-25", nakshatras: ["Swati"], tithis: ["Trayodashi"], windows: [{ start: "6:18 PM", end: "6:52 AM", endNextDay: true, minutes: 754 }] },
  { date: "2027-11-26", nakshatras: ["Swati"], tithis: ["Trayodashi"], windows: [{ start: "6:53 AM", end: "9:48 AM", minutes: 175 }] },
  { date: "2027-11-29", nakshatras: ["Mula"], tithis: ["Dwitiya"], windows: [{ start: "2:10 AM", startNextDay: true, end: "2:29 AM", endNextDay: true, minutes: 19 }] },
  { date: "2027-12-02", nakshatras: ["Uttara Ashadha"], tithis: ["Panchami"], windows: [{ start: "1:45 PM", end: "2:30 AM", endNextDay: true, minutes: 765 }] },
  { date: "2027-12-07", nakshatras: ["Uttara Bhadrapada"], tithis: ["Navami", "Dashami"], windows: [{ start: "2:16 PM", end: "6:57 AM", endNextDay: true, minutes: 1001 }] },
  { date: "2027-12-08", nakshatras: ["Revati"], tithis: ["Ekadashi"], windows: [{ start: "6:35 AM", startNextDay: true, end: "7:01 AM", endNextDay: true, minutes: 26 }] },
  { date: "2027-12-09", nakshatras: ["Revati"], tithis: ["Ekadashi"], windows: [{ start: "7:02 AM", end: "11:08 AM", minutes: 246 }] },
  { date: "2027-12-12", nakshatras: ["Rohini"], tithis: ["Chaturdashi"], windows: [{ start: "4:43 PM", end: "11:55 PM", minutes: 432 }] },
  { date: "2027-12-13", nakshatras: ["Rohini", "Mrigashira"], tithis: ["Purnima", "Pratipada"], windows: [{ start: "10:51 AM", end: "7:05 AM", endNextDay: true, minutes: 1214 }] },
  { date: "2027-12-14", nakshatras: ["Mrigashira"], tithis: ["Pratipada"], windows: [{ start: "7:06 AM", end: "1:25 PM", minutes: 379 }] },
];
