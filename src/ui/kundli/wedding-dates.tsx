"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faXmark } from "@fortawesome/free-solid-svg-icons";
import type { Lang, Text } from "@/lib/kundli/gunas";
import { rankWeddingDates, type BirthMoon, type DateChecks, type RankedDate } from "@/lib/kundli/wedding-dates";
import { muhuratMonthPath, muhuratMonths2027, WEDDING_DATE_FINDER_PATH } from "@/lib/muhurat-links";
import ShareButton, { OUTLINE_BUTTON } from "./share-button";

const COPY = {
  heading: { en: "Your 2027 wedding dates", hi: "आपके 2027 विवाह मुहूर्त" },
  intro: {
    en: "Each date gets four checks: the birth star and the Moon's position, for both the groom and the bride.",
    hi: "हर तिथि की चार जाँच होती हैं: वर और वधू दोनों के लिए जन्म नक्षत्र और चंद्रमा की स्थिति।",
  },
  unknown: {
    en: "A birth time is missing, so a check is ticked only if it holds for the whole birth day. With the exact time you may see more dates.",
    hi: "जन्म समय न होने के कारण जाँच तभी सही मानी गई है जब वह जन्म के पूरे दिन के लिए सही हो। सटीक समय से और तिथियाँ मिल सकती हैं।",
  },
  month: { en: "Month", hi: "महीना" },
  allMonths: { en: "All months", hi: "सभी महीने" },
  weekends: { en: "Weekends only", hi: "केवल शनिवार-रविवार" },
  best: { en: "Best dates", hi: "सबसे शुभ तिथियाँ" },
  bestNote: { en: "All four checks are favourable.", hi: "चारों जाँच अनुकूल हैं।" },
  noBest: {
    en: "No 2027 date passes all four checks for you both. This is common: about half of all birth star pairs have none. The good dates below are the closest.",
    hi: "2027 की कोई तिथि आप दोनों के लिए चारों जाँच में अनुकूल नहीं है। यह सामान्य है: लगभग आधी नक्षत्र जोड़ियों में ऐसा होता है। नीचे दी गई अच्छी तिथियाँ सबसे निकट हैं।",
  },
  good: { en: "Good dates", hi: "अच्छी तिथियाँ" },
  goodNote: {
    en: "Three of the four checks are favourable. Ask your pandit about the one marked with a cross.",
    hi: "चार में से तीन जाँच अनुकूल हैं। जिस पर क्रॉस है, उसके बारे में पंडित जी से पूछें।",
  },
  noneFilter: { en: "No matching dates with these filters. Try another month or include weekdays.", hi: "इन विकल्पों में कोई तिथि नहीं मिली। दूसरा महीना चुनें या सभी दिन शामिल करें।" },
  noneAtAll: { en: "No 2027 date passes three or more checks. Your pandit can suggest dates from the full calendar.", hi: "2027 की कोई तिथि तीन या अधिक जाँच में अनुकूल नहीं है। पंडित जी पूरे कैलेंडर से तिथि सुझा सकते हैं।" },
  time: { en: "Best time", hi: "शुभ समय" },
  details: { en: "Muhurat details", hi: "मुहूर्त विवरण" },
  invite: { en: "Create invite", hi: "निमंत्रण बनाएँ" },
  more: { en: "Show all", hi: "सभी देखें" },
  share: { en: "Share dates", hi: "तिथियाँ साझा करें" },
  whatsapp: { en: "Share dates on WhatsApp", hi: "WhatsApp पर तिथियाँ भेजें" },
  shareNote: { en: "Only the dates are shared, not the birth details.", hi: "केवल तिथियाँ भेजी जाती हैं, जन्म विवरण नहीं।" },
  calendar: { en: "See all 2027 dates", hi: "2027 की सभी तिथियाँ देखें" },
  advice: {
    en: "Times are for New Delhi and can shift by some minutes in your city. A pandit also checks things not covered here, such as the wedding Lagna and the positions of Jupiter and the Sun, so please confirm before booking.",
    hi: "समय नई दिल्ली के अनुसार है और आपके शहर में कुछ मिनट बदल सकता है। पंडित जी विवाह लग्न तथा गुरु और सूर्य की स्थिति भी देखते हैं, जो यहाँ शामिल नहीं हैं, इसलिए बुकिंग से पहले पुष्टि करें।",
  },
} satisfies Record<string, Text>;

const CHECKS: { key: keyof DateChecks; label: Text }[] = [
  { key: "groomStar", label: { en: "Groom's star", hi: "वर का नक्षत्र" } },
  { key: "groomMoon", label: { en: "Groom's Moon", hi: "वर का चंद्र" } },
  { key: "brideStar", label: { en: "Bride's star", hi: "वधू का नक्षत्र" } },
  { key: "brideMoon", label: { en: "Bride's Moon", hi: "वधू का चंद्र" } },
];

const FIRST_SHOWN = 6;
const LOCALE: Record<Lang, string> = { en: "en-IN", hi: "hi-IN-u-nu-latn" };

const todayInIndia = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());

/** Shown as UTC on purpose, so a visitor abroad still sees the Indian date. */
function formatDate(iso: string, lang: Lang, options: Intl.DateTimeFormatOptions, addDays = 0) {
  const day = new Date(`${iso}T00:00:00Z`);
  day.setUTCDate(day.getUTCDate() + addDays);
  return new Intl.DateTimeFormat(LOCALE[lang], { ...options, timeZone: "UTC" }).format(day);
}

function formatClock(iso: string, minutes: number, lang: Lang) {
  const m = minutes % 1440;
  const hour = Math.floor(m / 60);
  const clock = `${hour % 12 || 12}:${String(m % 60).padStart(2, "0")} ${hour < 12 ? "AM" : "PM"}`;
  return minutes < 1440 ? clock : `${clock} (${formatDate(iso, lang, { day: "numeric", month: "short" }, 1)})`;
}

const isWeekend = (iso: string) => [0, 6].includes(new Date(`${iso}T00:00:00Z`).getUTCDay());
const monthIndex = (iso: string) => Number(iso.slice(5, 7)) - 1;

export default function WeddingDates({ groom, bride, lang }: { groom: BirthMoon[]; bride: BirthMoon[]; lang: Lang }) {
  const [month, setMonth] = useState("");
  const [weekends, setWeekends] = useState(false);
  const t = (text: Text) => text[lang];

  const dates = useMemo(
    () => rankWeddingDates(groom, bride, todayInIndia()).filter((d) => d.score >= 3),
    [groom, bride]
  );
  const months = [...new Set(dates.map((d) => monthIndex(d.date)))];
  const shown = dates.filter((d) => (!month || monthIndex(d.date) === Number(month)) && (!weekends || isWeekend(d.date)));
  const best = shown.filter((d) => d.score === 4);
  const good = shown.filter((d) => d.score === 3);

  const top = [...best, ...good].slice(0, 3);
  const pageUrl = `https://weddinplanner.com${WEDDING_DATE_FINDER_PATH}`;
  const topText = top
    .map((d) => `• ${formatDate(d.date, lang, { weekday: "short", day: "numeric", month: "long", year: "numeric" })}`)
    .join("\n");
  const shareText =
    lang === "hi"
      ? `हमारे लिए शुभ विवाह तिथियाँ:\n${topText}\nआप भी मुफ़्त में देखें:`
      : `Good wedding dates for us:\n${topText}\nFind yours free:`;

  return (
    <section lang={lang} aria-labelledby="wedding-dates">
      <h2 id="wedding-dates" className="text-2xl text-main-dark">{t(COPY.heading)}</h2>
      <p className="mt-2 text-sm text-gray-700">{t(COPY.intro)}</p>
      {(groom.length > 1 || bride.length > 1) && (
        <p className="mt-3 rounded-md border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700">{t(COPY.unknown)}</p>
      )}

      {dates.length === 0 ? (
        <p className="mt-5 text-gray-700">{t(COPY.noneAtAll)}</p>
      ) : (
        <>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-gray-700">
            <label className="flex items-center gap-2">
              {t(COPY.month)}
              <select
                value={month}
                onChange={(e) => setMonth(e.target.value)}
                className="rounded-md border border-gray-300 bg-white px-3 py-2 text-base text-gray-800"
              >
                <option value="">{t(COPY.allMonths)}</option>
                {months.map((m) => (
                  <option key={m} value={m}>
                    {formatDate(`2027-${String(m + 1).padStart(2, "0")}-01`, lang, { month: "long" })}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={weekends}
                onChange={(e) => setWeekends(e.target.checked)}
                className="h-4 w-4 accent-main-dark"
              />
              {t(COPY.weekends)}
            </label>
          </div>

          {shown.length === 0 && <p role="status" className="mt-5 text-gray-700">{t(COPY.noneFilter)}</p>}
          {!dates.some((d) => d.score === 4) && <p className="mt-5 text-sm text-gray-700">{t(COPY.noBest)}</p>}
          <DateGroup key={`best-${month}-${weekends}`} title={COPY.best} note={COPY.bestNote} dates={best} lang={lang} />
          <DateGroup key={`good-${month}-${weekends}`} title={COPY.good} note={COPY.goodNote} dates={good} lang={lang} />
        </>
      )}

      <p className="mt-6 text-sm text-gray-700">{t(COPY.advice)}</p>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        {top.length > 0 && (
          <ShareButton text={shareText} url={pageUrl} label={t(COPY.share)} whatsappLabel={t(COPY.whatsapp)} />
        )}
        <Link
          href="/muhurat/2027"
          className={OUTLINE_BUTTON}
        >
          {t(COPY.calendar)}
        </Link>
      </div>
      {top.length > 0 && <p className="mt-2 text-sm text-gray-600">{t(COPY.shareNote)}</p>}
    </section>
  );
}

function DateGroup({ title, note, dates, lang }: { title: Text; note: Text; dates: RankedDate[]; lang: Lang }) {
  const [all, setAll] = useState(false);
  if (dates.length === 0) return null;
  const visible = all ? dates : dates.slice(0, FIRST_SHOWN);

  return (
    <div className="mt-6">
      <h3 className="text-xl text-main-dark">
        {title[lang]} ({dates.length})
      </h3>
      <p className="mt-1 text-sm text-gray-600">{note[lang]}</p>
      <ul className="mt-3 grid gap-4 sm:grid-cols-2">
        {visible.map((d) => (
          <li key={d.date} className="flex flex-col rounded-lg border border-gray-200 bg-white p-4">
            <p className="text-lg font-semibold text-gray-800">
              {formatDate(d.date, lang, { day: "numeric", month: "long", year: "numeric" })}
            </p>
            <p className="text-sm text-gray-500">{formatDate(d.date, lang, { weekday: "long" })}</p>
            <p className="mt-2 text-sm text-gray-700">
              {COPY.time[lang]}: {formatClock(d.date, d.from, lang)} – {formatClock(d.date, d.to, lang)}
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1 text-sm">
              {CHECKS.map(({ key, label }) => (
                <li key={key} className={`flex items-center gap-1.5 ${d.checks[key] ? "text-gray-700" : "text-main-darker"}`}>
                  <FontAwesomeIcon
                    icon={d.checks[key] ? faCheck : faXmark}
                    className={`h-3.5 w-3.5 shrink-0 ${d.checks[key] ? "text-green-700" : "text-main-darker"}`}
                  />
                  <span>
                    {label[lang]}
                    <span className="sr-only">
                      {d.checks[key]
                        ? { en: ": favourable", hi: ": अनुकूल" }[lang]
                        : { en: ": not favourable", hi: ": अनुकूल नहीं" }[lang]}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-auto flex gap-4 pt-4 text-sm font-medium text-main-dark">
              <Link href={muhuratMonthPath(2027, muhuratMonths2027[monthIndex(d.date)].slug)} className="hover:underline">
                {COPY.details[lang]}
              </Link>
              <Link href="/e-invites" className="hover:underline">
                {COPY.invite[lang]}
              </Link>
            </div>
          </li>
        ))}
      </ul>
      {!all && dates.length > FIRST_SHOWN && (
        <button type="button" onClick={() => setAll(true)} className="mt-4 text-sm font-semibold text-main-dark hover:underline">
          {COPY.more[lang]} ({dates.length})
        </button>
      )}
    </div>
  );
}
