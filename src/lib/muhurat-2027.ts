import { vivahMuhurat2027, type MuhuratDate, type MuhuratWindow } from "@/lib/muhurat-2027-dates";
import { muhuratMonthPath } from "@/lib/muhurat-links";

export type Month2027 = {
  slug: string;
  name: string;
  /** One or two sentences for the year page. */
  summary: string;
  /** Opening paragraph of the month page. */
  intro: string;
  /** Why the month has the dates it has. */
  whyTitle: string;
  why: string[];
  tips: { lead: string; detail: string }[];
};

export const months2027: Month2027[] = [
  {
    slug: "january",
    name: "January",
    summary:
      "The season opens on 15 January, right after Makar Sankranti ends Kharmas. The last weekend, 30–31 January, is a full Saturday–Sunday pair.",
    intro:
      "January 2027 is a month of two halves. There are no Vivah Muhurat dates in the first two weeks because of Kharmas, and then the wedding season opens from the middle of the month.",
    whyTitle: "Why January 2027 dates start on the 15th",
    why: [
      "The first half of January falls in Kharmas (also called Dhanurmas), the solar month in which the Sun passes through Sagittarius. Weddings are traditionally paused until it ends.",
      "The Sun enters Capricorn on the night of 14 January 2027, which is Makar Sankranti. The first wedding muhurat follows the next morning.",
    ],
    tips: [
      { lead: "Plan for fog.", detail: " Trains and flights across North India often run late in January, so ask outstation guests to arrive a day early." },
      { lead: "Keep guests warm.", detail: " If your muhurat is late at night, book an indoor mandap or arrange heaters and hot drinks." },
      { lead: "Do not rely on 18 January.", detail: " Its muhurat lasts only a few minutes, which is too short for most ceremonies." },
    ],
  },
  {
    slug: "february",
    name: "February",
    summary:
      "A strong month with pleasant weather. It includes Vasant Panchami on 11 February, a day many families favour for weddings.",
    intro:
      "February 2027 is one of the easiest months to plan a wedding in. The dates are spread from the first week to the last, and the weather is comfortable in most of India.",
    whyTitle: "Why February is a favourite wedding month",
    why: [
      "February falls after Kharmas and before the Holi break, so there is no long pause anywhere in the month.",
      "Vasant Panchami falls on 11 February 2027. It is dedicated to Goddess Saraswati, and many families treat it as a naturally auspicious day for marriage. In 2027 it also appears in the regular muhurat list.",
    ],
    tips: [
      { lead: "Book Vasant Panchami early.", detail: " Banquet halls, pandits and bands are usually in high demand on this day." },
      { lead: "Consider an outdoor venue.", detail: " Mild days suit lawns and gardens, though evenings in the north can still be cool." },
      { lead: "Use the weekend dates.", detail: " Sunday dates are easier for working guests, so shortlist those first." },
    ],
  },
  {
    slug: "march",
    name: "March",
    summary:
      "All the dates fall in the first two weeks. From 15 March the Sun is in Pisces and weddings pause again until mid-April.",
    intro:
      "March 2027 is a short wedding window. All of its Vivah Muhurat dates fall between the 1st and the 14th, so families hoping for a spring wedding need to act early.",
    whyTitle: "Why there are no dates after 14 March 2027",
    why: [
      "The Sun enters Pisces on 15 March 2027. This begins the second Kharmas of the year, also called Meena Maas, when weddings are traditionally paused.",
      "Holashtak, the eight days before Holi, also falls in this period. Holika Dahan is on 21 March and Holi is on 22 March 2027. Wedding dates return in the second half of April.",
    ],
    tips: [
      { lead: "Lock vendors by the end of the year.", detail: " Seven dates in two weeks means caterers and decorators fill up fast." },
      { lead: "Check exam dates.", detail: " School and board exams often run in March, which can affect families with children." },
      { lead: "Look at 14 March.", detail: " It is the only Sunday in the list and the last date before the pause." },
    ],
  },
  {
    slug: "april",
    name: "April",
    summary:
      "Dates return on 18 April, after the Sun moves into Aries. Eight of the nine dates fall between 19 and 28 April.",
    intro:
      "After a month-long pause, weddings restart in the second half of April 2027. The dates come close together, which gives you good options for a ceremony and a separate reception.",
    whyTitle: "Why April 2027 dates start on the 18th",
    why: [
      "The Sun stays in Pisces until 14 April 2027, and weddings are traditionally paused until it leaves. When it enters Aries, known as Mesha Sankranti, the pause ends.",
      "The first muhurat after that falls on 18 April. From there the dates run almost back to back until 28 April.",
    ],
    tips: [
      { lead: "Plan around the heat.", detail: " Afternoons can be hot across much of India, so an evening ceremony or an air-conditioned hall is safer." },
      { lead: "Compare weekdays.", detail: " Most dates in this run fall on weekdays, when venues are often easier to negotiate with." },
      { lead: "Confirm the length of the muhurat.", detail: " The muhurat on 24 April lasts just over an hour, so ask your pandit whether it is enough." },
    ],
  },
  {
    slug: "may",
    name: "May",
    summary:
      "The busiest wedding month of 2027. It includes Akshaya Tritiya on 9 May and an unbroken run of dates from 13 to 25 May.",
    intro:
      "May 2027 has more Vivah Muhurat dates than any other month of the year. If you need flexibility to match venues, leave and family schedules, this is the month to look at first.",
    whyTitle: "Why May has the most wedding dates in 2027",
    why: [
      "No long restriction such as Kharmas or Chaturmas falls in May 2027, so every day with a suitable Nakshatra, Tithi and Yoga can be considered. That gives an unbroken run from 13 to 25 May.",
      "Akshaya Tritiya falls on Sunday, 9 May 2027. It is widely regarded as an Abujh Muhurat, a day considered auspicious without a separate calculation, and it is in the regular muhurat list too.",
    ],
    tips: [
      { lead: "Beat the heat.", detail: " May is peak summer in most of India. Choose an indoor venue or an evening ceremony, and plan plenty of drinking water." },
      { lead: "Expect a rush on 9 May.", detail: " A Sunday that is also Akshaya Tritiya will be one of the most wanted dates of the year." },
      { lead: "Use the school holidays.", detail: " Many schools are closed for summer, which makes travel easier for families." },
    ],
  },
  {
    slug: "june",
    name: "June",
    summary:
      "The second busiest month, with dates from the 1st to the 28th. It is the last big window before Chaturmas.",
    intro:
      "June 2027 gives you a wide choice of dates across the whole month. It is also the last big wedding window before the four-month break that begins in July.",
    whyTitle: "Why June 2027 is the last big window before Chaturmas",
    why: [
      "Devshayani Ekadashi falls on 14 July 2027 and begins Chaturmas, when weddings are traditionally paused for about four months. Many families therefore try to finish weddings in June.",
      "The dates are well spread, with a close run from 9 to 13 June and another from 15 to 21 June.",
    ],
    tips: [
      { lead: "Have a rain plan.", detail: " The monsoon reaches Kerala around the start of June and moves north through the month, so keep a covered option ready." },
      { lead: "Check the shorter dates.", detail: " The muhurats on 5 June and 20 June are under an hour long. Confirm these with your pandit first." },
      { lead: "Do not wait for July.", detail: " Only a few dates remain after June, so treat it as your main option for the season." },
    ],
  },
  {
    slug: "july",
    name: "July",
    summary:
      "Only a handful of dates, all between the 7th and the 12th, before Chaturmas begins on 14 July.",
    intro:
      "July 2027 has a very small wedding window. All of its dates fall within one week, just before Chaturmas begins.",
    whyTitle: "Why July 2027 has so few wedding dates",
    why: [
      "Devshayani Ekadashi is on 14 July 2027. In Hindu belief, Lord Vishnu goes into rest on this day, and weddings are paused until he wakes on Devuthani Ekadashi in November.",
      "That leaves only the days before 14 July. After them, the next Vivah Muhurat is on 10 November 2027.",
    ],
    tips: [
      { lead: "Prepare for rain.", detail: " The monsoon covers most of the country in July, so a fully covered venue is the safest choice." },
      { lead: "Ask about off-season rates.", detail: " Fewer weddings in July can mean better prices and more choice of vendors." },
      { lead: "Keep a second date ready.", detail: " If a July date falls through, the next muhurat is about four months away." },
    ],
  },
  {
    slug: "august",
    name: "August",
    summary: "No Vivah Muhurat. The whole month falls within Chaturmas.",
    intro:
      "There are no Vivah Muhurat dates in August 2027. The whole month falls within Chaturmas, when Hindu weddings are traditionally paused.",
    whyTitle: "Why there are no wedding dates in August 2027",
    why: [
      "Chaturmas runs from Devshayani Ekadashi on 14 July to Devuthani Ekadashi on 10 November 2027. Families who follow the Panchang avoid weddings, griha pravesh and other major ceremonies in this period.",
      "It remains a full month for worship and festivals, including Nag Panchami on 6 August 2027.",
    ],
    tips: [
      { lead: "Use August to plan.", detail: " Venues are quieter now, which makes it a good time to visit, compare and book for November." },
      { lead: "Start kundli matching.", detail: " Finish horoscope matching before you shortlist a November or December date." },
      { lead: "Consider a court marriage.", detail: " A civil marriage does not need a muhurat. Some couples register first and hold the ceremony later." },
    ],
  },
  {
    slug: "september",
    name: "September",
    summary: "No Vivah Muhurat. Chaturmas continues, and Pitru Paksha falls in the second half.",
    intro:
      "There are no Vivah Muhurat dates in September 2027. Chaturmas continues through the month, and Pitru Paksha also falls in its second half.",
    whyTitle: "Why there are no wedding dates in September 2027",
    why: [
      "September lies fully inside Chaturmas, which lasts until 10 November 2027.",
      "Pitru Paksha, the fortnight for honouring ancestors, ends with Sarva Pitru Amavasya on 29 September 2027. New beginnings such as weddings are avoided on these days even by many families who do not follow Chaturmas strictly.",
    ],
    tips: [
      { lead: "Confirm your November venue.", detail: " The first dates after the break are in high demand, so sign the booking now." },
      { lead: "Order wedding wear.", detail: " Lehengas and sherwanis made to order can take weeks, plus time for fittings." },
      { lead: "Shortlist invitations.", detail: " Settle the design and guest list now, so you can send invitations in October." },
    ],
  },
  {
    slug: "october",
    name: "October",
    summary: "No Vivah Muhurat. Navratri and Diwali fall this month, and weddings resume in November.",
    intro:
      "There are no Vivah Muhurat dates in October 2027. It is a month of festivals, with Navratri at the start and Diwali at the end, and weddings return soon after in November.",
    whyTitle: "Why there are no wedding dates in October 2027",
    why: [
      "Chaturmas is still running in October. It ends on Devuthani Ekadashi, 10 November 2027.",
      "Diwali falls on 29 October 2027, so the first wedding dates arrive less than two weeks after it.",
    ],
    tips: [
      { lead: "Shop during the festive sales.", detail: " Navratri and Diwali offers are useful for jewellery, clothes and home items." },
      { lead: "Book travel early.", detail: " Trains and flights are crowded around Diwali and Chhath, just before the November wedding dates." },
      { lead: "Send your invitations.", detail: " For a wedding in mid-November, guests should have the date before Diwali." },
    ],
  },
  {
    slug: "november",
    name: "November",
    summary:
      "Weddings resume on 10 November with Devuthani Ekadashi. This is the most sought-after month of the winter season.",
    intro:
      "November 2027 is when the wedding season reopens after almost four months. The dates begin on Devuthani Ekadashi and continue to the end of the month.",
    whyTitle: "Why the wedding season restarts on 10 November 2027",
    why: [
      "Devuthani Ekadashi, also called Dev Uthani or Prabodhini Ekadashi, falls on 10 November 2027. It marks the end of Chaturmas, and many families treat it as an Abujh Muhurat for marriage.",
      "Tulasi Vivah, the ceremonial wedding of Tulsi and Lord Vishnu, is on 11 November 2027. Both days are in this month's muhurat list.",
    ],
    tips: [
      { lead: "Book six months ahead or more.", detail: " Demand builds up over the four-month break, and the first dates are taken quickly." },
      { lead: "Look at 20–21 November.", detail: " It is the only full Saturday–Sunday pair in the month." },
      { lead: "Avoid 29 November unless your pandit agrees.", detail: " Its muhurat lasts under half an hour." },
    ],
  },
  {
    slug: "december",
    name: "December",
    summary:
      "The last dates of the year, all before 15 December. Kharmas begins on 16 December and pauses weddings until January 2028.",
    intro:
      "December 2027 closes the wedding year. All of its Vivah Muhurat dates fall in the first two weeks, before Kharmas begins.",
    whyTitle: "Why there are no dates after 14 December 2027",
    why: [
      "The Sun enters Sagittarius on 16 December 2027, which begins Kharmas. Weddings pause for about a month, until Makar Sankranti in January 2028.",
      "Vivah Panchami, which celebrates the wedding of Lord Ram and Sita, falls on 3 December 2027. It is not in this muhurat list, and some families in Mithila avoid marrying on that day even though it is a major festival.",
    ],
    tips: [
      { lead: "Compare prices with late December.", detail: " Hotels often charge more near Christmas and New Year, so early December can be better value." },
      { lead: "Choose a warm venue.", detail: " Nights are cold in the north, so plan heating for the mandap and dining area." },
      { lead: "Check 8 December carefully.", detail: " Its muhurat lasts under half an hour, so confirm it with your pandit." },
    ],
  },
];

const monthNumber = (slug: string) => months2027.findIndex((m) => m.slug === slug) + 1;

export function getMonth2027(slug: string) {
  return months2027.find((m) => m.slug === slug);
}

export function getDates2027(slug: string): MuhuratDate[] {
  const prefix = `2027-${String(monthNumber(slug)).padStart(2, "0")}-`;
  return vivahMuhurat2027.filter((d) => d.date.startsWith(prefix));
}

export const totalDates2027 = vivahMuhurat2027.length;

export const month2027Path = (slug: string) => muhuratMonthPath(2027, slug);

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export const dayOfMonth = (iso: string) => Number(iso.slice(8));

export function weekday(iso: string) {
  return WEEKDAYS[new Date(`${iso}T00:00:00Z`).getUTCDay()];
}

export const isWeekend = (iso: string) => ["Saturday", "Sunday"].includes(weekday(iso));

export const totalMinutes = (d: MuhuratDate) => d.windows.reduce((sum, w) => sum + w.minutes, 0);

/** Under an hour in total: worth a warning, as most ceremonies take longer. */
export const isShortMuhurat = (d: MuhuratDate) => totalMinutes(d) < 60;

export function formatWindow(iso: string, w: MuhuratWindow) {
  const next = new Date(`${iso}T00:00:00Z`);
  next.setUTCDate(next.getUTCDate() + 1);
  const nextLabel = ` (${next.getUTCDate()} ${months2027[next.getUTCMonth()].name.slice(0, 3)})`;
  return `${w.start}${w.startNextDay ? nextLabel : ""} – ${w.end}${w.endNextDay ? nextLabel : ""}`;
}

/** ["a", "b", "c"] -> "a, b and c" */
export function joinList(items: (string | number)[]) {
  if (items.length < 2) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

const IMG = {
  sunsetMandap: { src: "/muhurat/muhurat-main.webp", alt: "Flower-decorated Hindu wedding mandap at sunset" },
  autumnMandap: { src: "/muhurat/muhurat-nov-main.webp", alt: "Wedding mandap with marigold garlands and diyas under the phases of the Moon" },
  nightMandap: { src: "/muhurat/muhurat-dec-2026.webp", alt: "Lit wedding mandap under a starry winter night sky" },
  panchang: { src: "/muhurat/muhurat-calendar-1.webp", alt: "Hindu Panchang calendar with marigolds, diyas and kumkum" },
  zodiac: { src: "/muhurat/muhurat-2026-main.webp", alt: "Vedic zodiac wheel beside a wedding calendar" },
  nakshatra: { src: "/muhurat/muhurat-nov-other.webp", alt: "Two Nakshatra constellations joined together, as in kundli matching" },
  vishnu: { src: "/muhurat/muhurat-2026-other.webp", alt: "Lord Vishnu resting on Shesha during Chaturmas" },
};

/** Cover and supporting image for each month, plus the month name in Hindi. */
const MONTH_MEDIA: Record<string, { hindi: string; cover: keyof typeof IMG; support: keyof typeof IMG }> = {
  january: { hindi: "जनवरी", cover: "nightMandap", support: "nakshatra" },
  february: { hindi: "फरवरी", cover: "sunsetMandap", support: "panchang" },
  march: { hindi: "मार्च", cover: "panchang", support: "zodiac" },
  april: { hindi: "अप्रैल", cover: "autumnMandap", support: "nakshatra" },
  may: { hindi: "मई", cover: "zodiac", support: "panchang" },
  june: { hindi: "जून", cover: "sunsetMandap", support: "nakshatra" },
  july: { hindi: "जुलाई", cover: "autumnMandap", support: "vishnu" },
  august: { hindi: "अगस्त", cover: "vishnu", support: "panchang" },
  september: { hindi: "सितंबर", cover: "panchang", support: "vishnu" },
  october: { hindi: "अक्टूबर", cover: "zodiac", support: "vishnu" },
  november: { hindi: "नवंबर", cover: "autumnMandap", support: "nakshatra" },
  december: { hindi: "दिसंबर", cover: "nightMandap", support: "zodiac" },
};

export function getMonthMedia(slug: string) {
  const { hindi, cover, support } = MONTH_MEDIA[slug];
  return { hindi, cover: IMG[cover], support: IMG[support] };
}

/** Traditional associations of the Nakshatras in the 2027 list. */
export const NAKSHATRA_NOTES: Record<string, string> = {
  Rohini: "ruled by the Moon and linked with growth, beauty and affection.",
  Mrigashira: "a gentle star linked with curiosity and companionship.",
  Magha: "linked with the ancestors, family honour and tradition.",
  "Uttara Phalguni": "its deity is Aryaman, who is associated with marriage and lasting unions.",
  Hasta: "its deity is Savitar, and it is linked with skill and care.",
  Swati: "its deity is Vayu, and it is linked with independence and balance.",
  Anuradha: "its deity is Mitra, the god of friendship and partnership.",
  Mula: "linked with roots and foundations.",
  "Uttara Ashadha": "linked with lasting success and commitment.",
  "Uttara Bhadrapada": "linked with depth, patience and stability.",
  Revati: "its deity is Pushan, the protector of journeys and new beginnings.",
};

/** Minutes after the date's own midnight, e.g. 1:00 AM next day -> 1500. */
function toMinutes(time: string, nextDay?: boolean) {
  const [clock, half] = time.split(" ");
  const [h, m] = clock.split(":").map(Number);
  return ((h % 12) + (half === "PM" ? 12 : 0)) * 60 + m + (nextDay ? 1440 : 0);
}

/** True when at least an hour of the muhurat falls between two clock times. */
function hasHourBetween(d: MuhuratDate, from: number, to: number) {
  const overlap = d.windows.reduce((sum, w) => {
    const start = Math.max(from, toMinutes(w.start, w.startNextDay));
    const end = Math.min(to, toMinutes(w.end, w.endNextDay));
    return sum + Math.max(0, end - start);
  }, 0);
  return overlap >= 60;
}

/** 6 PM to midnight */
export const hasEveningMuhurat = (d: MuhuratDate) => hasHourBetween(d, 18 * 60, 24 * 60);
/** 8 AM to 5 PM */
export const hasDaytimeMuhurat = (d: MuhuratDate) => hasHourBetween(d, 8 * 60, 17 * 60);

export function formatDuration(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  const hours = h ? `${h} hour${h === 1 ? "" : "s"}` : "";
  return [hours, m ? `${m} min` : ""].filter(Boolean).join(" ");
}
