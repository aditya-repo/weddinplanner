"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFilePdf, faShareNodes } from "@fortawesome/free-solid-svg-icons";
import { birthCities, findBirthCity } from "@/lib/kundli/cities";
import { bandFor, gunas, nakshatras, rashis, type Lang, type Text } from "@/lib/kundli/gunas";
import type { BirthInput, MangalStatus, MatchOutcome, PersonResult } from "@/lib/kundli/match";
import { KUNDLI_MATCHING_PATH } from "@/lib/muhurat-links";
import LanguageToggle from "./language-toggle";
import ShareButton, { openShareMenu, OUTLINE_BUTTON } from "./share-button";

const WeddingDates = dynamic(() => import("./wedding-dates"));

type PersonForm = { name: string; date: string; time: string; unknownTime: boolean; place: string };
type PersonKey = "groom" | "bride";
type Errors = Partial<Record<`${PersonKey}-${"date" | "time" | "place"}`, string>>;

const EMPTY: PersonForm = { name: "", date: "", time: "", unknownTime: false, place: "" };
const PEOPLE: { key: PersonKey; title: string }[] = [
  { key: "groom", title: "Groom's birth details" },
  { key: "bride", title: "Bride's birth details" },
];
const FIRST_DATE = "1920-01-01";

const INPUT =
  "mt-1 block w-full min-w-0 rounded-md border border-gray-300 bg-white px-3 py-2.5 text-base text-gray-800 focus:border-main-dark focus:outline-none focus:ring-1 focus:ring-main-dark disabled:bg-gray-100 disabled:text-gray-400";

const COPY = {
  heading: { en: "Your match result", hi: "आपका मिलान परिणाम" },
  outOf: { en: "out of 36 gunas", hi: "36 में से गुण" },
  depends: { en: "Depends on the birth time", hi: "जन्म समय पर निर्भर" },
  range: {
    en: "A birth time is missing, so this is the lowest and highest score possible for that day. Try to find the exact time for a firm result.",
    hi: "जन्म समय न होने के कारण यह उस दिन का न्यूनतम और अधिकतम संभव अंक है। सही परिणाम के लिए सटीक समय पता करें।",
  },
  noon: { en: "The guna points use 12 noon for the missing time.", hi: "गुणों के अंकों में अज्ञात समय के लिए दोपहर 12 बजे माना गया है।" },
  groom: { en: "Groom", hi: "वर" },
  bride: { en: "Bride", hi: "वधू" },
  rashi: { en: "Moon sign", hi: "चंद्र राशि" },
  star: { en: "Birth star", hi: "जन्म नक्षत्र" },
  pada: { en: "pada", hi: "चरण" },
  mangal: { en: "Mangal Dosha", hi: "मंगल दोष" },
  table: { en: "The 8 gunas", hi: "अष्टकूट के 8 गुण" },
  full: { en: "Full points", hi: "पूरे अंक" },
  part: { en: "Partly matched", hi: "आंशिक मिलान" },
  zero: { en: "Not matched", hi: "मेल नहीं" },
  nadiException: {
    en: "Both share the same Nadi, but a traditional exception applies, so full points are given. Some pandits may still count this as Nadi Dosha.",
    hi: "दोनों की नाड़ी एक है, पर परंपरागत अपवाद लागू होने से पूरे अंक दिए गए हैं। कुछ पंडित जी इसे फिर भी नाड़ी दोष मान सकते हैं।",
  },
  nadiDosha: {
    en: "Zero here is called Nadi Dosha. Ask your pandit whether an exception applies.",
    hi: "यहाँ शून्य अंक को नाड़ी दोष कहते हैं। अपवाद लागू होता है या नहीं, यह पंडित जी से पूछें।",
  },
  bhakootDosha: {
    en: "Zero here is called Bhakoot Dosha. Ask your pandit whether an exception applies.",
    hi: "यहाँ शून्य अंक को भकूट दोष कहते हैं। अपवाद लागू होता है या नहीं, यह पंडित जी से पूछें।",
  },
  mangalNote: {
    en: "Mangal Dosha is separate from the 36 points, and its rules differ between traditions.",
    hi: "मंगल दोष 36 अंकों से अलग देखा जाता है और इसके नियम परंपरा के अनुसार बदलते हैं।",
  },
  advice: {
    en: "This is a traditional guide, not a prediction. Please confirm the match with your family pandit before deciding.",
    hi: "यह परंपरागत मार्गदर्शन है, भविष्यवाणी नहीं। निर्णय से पहले अपने परिवार के पंडित जी से पुष्टि करें।",
  },
  share: { en: "Share score", hi: "अंक साझा करें" },
  whatsapp: { en: "Share score on WhatsApp", hi: "WhatsApp पर अंक भेजें" },
  download: { en: "Download PDF report", hi: "PDF रिपोर्ट डाउनलोड करें" },
  sharePdf: { en: "Share PDF report", hi: "PDF रिपोर्ट साझा करें" },
  making: { en: "Preparing…", hi: "तैयार हो रही है…" },
  pdfFailed: { en: "The PDF could not be made. Please try again.", hi: "PDF नहीं बन सकी। कृपया फिर कोशिश करें।" },
  shareNote: {
    en: "Sharing the score sends no birth details. The PDF report includes them, so your pandit can check the charts.",
    hi: "अंक साझा करने पर जन्म विवरण नहीं भेजा जाता। PDF रिपोर्ट में जन्म विवरण होता है, ताकि पंडित जी कुंडली जाँच सकें।",
  },
  reportTitle: { en: "Kundli Matching Report", hi: "कुंडली मिलान रिपोर्ट" },
  name: { en: "Name", hi: "नाम" },
  born: { en: "Date of birth", hi: "जन्म तिथि" },
  time: { en: "Time of birth", hi: "जन्म समय" },
  place: { en: "Place of birth", hi: "जन्म स्थान" },
  noTime: { en: "Not known", hi: "ज्ञात नहीं" },
  dates: { en: "Find our wedding dates", hi: "हमारे विवाह मुहूर्त देखें" },
  fullMatch: { en: "Check your full Kundli match", hi: "पूरा कुंडली मिलान देखें" },
  invites: { en: "See invitation videos", hi: "निमंत्रण वीडियो देखें" },
} satisfies Record<string, Text>;

const MANGAL: Record<MangalStatus, Text> = {
  none: { en: "Not present", hi: "नहीं है" },
  mild: { en: "Mild: seen from the Moon or Venus, not the Lagna", hi: "आंशिक: चंद्र या शुक्र से, लग्न से नहीं" },
  strong: { en: "Present: seen from the Lagna", hi: "है: लग्न से" },
  cancelled: { en: "Cancelled: Mars is in its own or exalted sign", hi: "निरस्त: मंगल स्वराशि या उच्च राशि में है" },
  unknown: { en: "Needs the birth time", hi: "जन्म समय आवश्यक है" },
};

function todayLocal() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function validate(forms: Record<PersonKey, PersonForm>) {
  const errors: Errors = {};
  const read = (key: PersonKey): BirthInput | null => {
    const f = forms[key];
    const city = findBirthCity(f.place);
    if (!f.date) errors[`${key}-date`] = "Enter the date of birth.";
    else if (f.date < FIRST_DATE || f.date > todayLocal()) errors[`${key}-date`] = "Enter a date from 1920 up to today.";
    if (!f.unknownTime && !f.time) errors[`${key}-time`] = "Enter the time, or tick the box below.";
    if (!f.place.trim()) errors[`${key}-place`] = "Enter the place of birth.";
    else if (!city) errors[`${key}-place`] = "Pick a city from the list. If yours is missing, choose the nearest one.";
    if (!city || !f.date) return null;
    return { date: f.date, time: f.unknownTime ? null : f.time, city };
  };
  const groom = read("groom");
  const bride = read("bride");
  return { errors, groom, bride };
}

type Props = {
  pageUrl: string;
  /** "match" shows the 36-point result first; "dates" goes straight to wedding dates. */
  mode?: "match" | "dates";
};

export default function KundliMatchingTool({ pageUrl, mode = "match" }: Props) {
  const [forms, setForms] = useState<Record<PersonKey, PersonForm>>({ groom: EMPTY, bride: EMPTY });
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const [result, setResult] = useState<MatchOutcome | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!result) return;
    resultRef.current?.focus({ preventScroll: true });
    resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [result]);

  const update = (key: PersonKey, change: Partial<PersonForm>) => {
    setForms((prev) => ({ ...prev, [key]: { ...prev[key], ...change } }));
    // An old score must not sit beside changed birth details. A name changes nothing.
    if (!("name" in change)) setResult(null);
  };

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    const { errors: found, groom, bride } = validate(forms);
    setErrors(found);
    setFailed(false);
    const firstError = Object.keys(found)[0];
    if (firstError || !groom || !bride) {
      if (firstError) document.getElementById(firstError)?.focus();
      return;
    }
    setBusy(true);
    try {
      const { matchCouple } = await import("@/lib/kundli/match");
      setResult(matchCouple(groom, bride));
    } catch (error) {
      console.error("[kundli-matching]", error);
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <form onSubmit={submit} noValidate className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm sm:p-6">
        <div className="grid gap-8 md:grid-cols-2">
          {PEOPLE.map(({ key, title }) => (
            <PersonFields
              key={key}
              id={key}
              title={title}
              showName={mode === "match"}
              value={forms[key]}
              errors={errors}
              onChange={(change) => update(key, change)}
            />
          ))}
        </div>
        <datalist id="birth-cities">
          {birthCities.map((c) => (
            <option key={c.name} value={c.name} />
          ))}
        </datalist>
        <button
          type="submit"
          disabled={busy}
          className="mt-6 w-full rounded-md bg-main-dark px-6 py-3 text-base font-semibold text-white hover:bg-main-darker disabled:opacity-70 sm:w-auto"
        >
          {mode === "dates" ? (busy ? "Finding…" : "Find wedding dates") : busy ? "Matching…" : "Match Kundli"}
        </button>
        <p className="mt-3 text-sm text-gray-600">
          Free, with no sign-up. The result is worked out on your own device, so birth details are not sent to us or saved.
        </p>
        {failed && (
          <p role="alert" className="mt-3 text-sm font-medium text-main-darker">
            The result could not be worked out. Please check your internet connection and try again.
          </p>
        )}
      </form>

      {result && (
        <div ref={resultRef} tabIndex={-1} className="mt-8 scroll-mt-24 focus:outline-none">
          {mode === "dates" ? <DatesResult result={result} /> : <Result result={result} forms={forms} pageUrl={pageUrl} />}
        </div>
      )}
    </>
  );
}

function PersonFields({
  id,
  title,
  showName,
  value,
  errors,
  onChange,
}: {
  id: PersonKey;
  title: string;
  showName: boolean;
  value: PersonForm;
  errors: Errors;
  onChange: (change: Partial<PersonForm>) => void;
}) {
  const field = (name: "date" | "time" | "place") => {
    const key = `${id}-${name}` as const;
    return {
      input: { id: key, "aria-invalid": Boolean(errors[key]), "aria-describedby": errors[key] ? `${key}-error` : undefined },
      error: errors[key] && (
        <p id={`${key}-error`} className="mt-1 text-sm text-main-darker">
          {errors[key]}
        </p>
      ),
    };
  };
  const date = field("date");
  const time = field("time");
  const place = field("place");

  return (
    <fieldset className="min-w-0 space-y-4">
      <legend className="mb-3 text-lg font-semibold text-main-dark">{title}</legend>
      {showName && (
        <div>
          <label htmlFor={`${id}-name`} className="text-sm font-medium text-gray-700">
            Name <span className="font-normal text-gray-500">(optional, for the PDF report)</span>
          </label>
          <input
            id={`${id}-name`}
            type="text"
            autoComplete="off"
            maxLength={60}
            value={value.name}
            onChange={(e) => onChange({ name: e.target.value })}
            className={INPUT}
          />
        </div>
      )}
      <div>
        <label htmlFor={`${id}-date`} className="text-sm font-medium text-gray-700">Date of birth</label>
        <input
          type="date"
          min={FIRST_DATE}
          value={value.date}
          onChange={(e) => onChange({ date: e.target.value })}
          className={INPUT}
          {...date.input}
        />
        {date.error}
      </div>
      <div>
        <label htmlFor={`${id}-time`} className="text-sm font-medium text-gray-700">Time of birth</label>
        <input
          type="time"
          value={value.unknownTime ? "" : value.time}
          disabled={value.unknownTime}
          onChange={(e) => onChange({ time: e.target.value })}
          className={INPUT}
          {...time.input}
        />
        {time.error}
        <label className="mt-2 flex items-center gap-2 text-sm text-gray-700">
          <input
            type="checkbox"
            checked={value.unknownTime}
            onChange={(e) => onChange({ unknownTime: e.target.checked })}
            className="h-4 w-4 accent-main-dark"
          />
          I don&apos;t know the time
        </label>
      </div>
      <div>
        <label htmlFor={`${id}-place`} className="text-sm font-medium text-gray-700">Place of birth</label>
        <input
          type="text"
          list="birth-cities"
          autoComplete="off"
          placeholder="Type a city, e.g. Patna"
          value={value.place}
          onChange={(e) => onChange({ place: e.target.value })}
          className={INPUT}
          {...place.input}
        />
        {place.error}
      </div>
    </fieldset>
  );
}

function DatesResult({ result }: { result: MatchOutcome }) {
  const [lang, setLang] = useState<Lang>("en");
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm sm:p-6">
      <div className="mb-4 flex justify-end">
        <LanguageToggle lang={lang} onChange={setLang} />
      </div>
      <WeddingDates groom={result.groom.possible} bride={result.bride.possible} lang={lang} />
      <p lang={lang} className="mt-5 text-sm">
        <Link href={KUNDLI_MATCHING_PATH} className="font-semibold text-main-dark hover:underline">
          {COPY.fullMatch[lang]}
        </Link>
      </p>
    </div>
  );
}

function Result({
  result,
  forms,
  pageUrl,
}: {
  result: MatchOutcome;
  forms: Record<PersonKey, PersonForm>;
  pageUrl: string;
}) {
  const [lang, setLang] = useState<Lang>("en");
  const [showDates, setShowDates] = useState(false);
  const [pdf, setPdf] = useState<"idle" | "busy" | "failed">("idle");
  const sectionRef = useRef<HTMLElement>(null);
  const t = (text: Text) => text[lang];
  const { range } = result;
  const band = bandFor(range ? range[0] : result.total);
  // With a missing birth time the score is a range, which may cross two bands.
  const firm = !range || bandFor(range[1]) === band;
  const scoreText = range ? `${range[0]} – ${range[1]}` : String(result.total);
  const verdict = firm ? band.label : COPY.depends;
  const shareText =
    lang === "hi"
      ? `हमारा कुंडली मिलान: ${scoreText}/36 गुण (${verdict.hi})। आप भी मुफ़्त में देखें:`
      : `Our Kundli matching score is ${scoreText}/36 (${verdict.en}). Check yours free:`;

  const statusOf = (index: number): Text => {
    const score = result.scores[index];
    return score === gunas[index].max ? COPY.full : score === 0 ? COPY.zero : COPY.part;
  };
  const note = (index: number): Text | null => {
    if (index === 7 && result.nadiException) return COPY.nadiException;
    if (index === 7 && result.scores[7] === 0) return COPY.nadiDosha;
    if (index === 6 && result.scores[6] === 0) return COPY.bhakootDosha;
    return null;
  };

  async function makePdf() {
    const { createReportPdf } = await import("@/lib/kundli/report");
    const locale = lang === "hi" ? "hi-IN-u-nu-latn" : "en-IN";
    const longDate = (date: Date, timeZone?: string) =>
      new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric", timeZone }).format(date);
    const person = (key: PersonKey) => {
      const form = forms[key];
      const rows: [string, string][] = [
        [t(COPY.born), longDate(new Date(`${form.date}T00:00:00Z`), "UTC")],
        [t(COPY.time), form.unknownTime ? t(COPY.noTime) : formatTime(form.time)],
        [t(COPY.place), findBirthCity(form.place)?.name ?? form.place],
        ...personRows(result[key], t),
      ];
      if (form.name.trim()) rows.unshift([t(COPY.name), form.name.trim()]);
      return { title: t(COPY[key]), rows };
    };
    const extraNotes = gunas.flatMap((guna, i) => {
      const extra = note(i);
      return extra ? [`${t(guna.name)}: ${t(extra)}`] : [];
    });
    return createReportPdf({
      title: t(COPY.reportTitle),
      madeOn: longDate(new Date()),
      score: scoreText,
      outOf: t(COPY.outOf),
      verdict: t(verdict),
      detail: t(range ? COPY.range : band.detail),
      people: [person("groom"), person("bride")],
      gunaTitle: t(COPY.table),
      gunas: gunas.map((guna, i) => ({
        name: t(guna.name),
        about: t(guna.about),
        score: `${result.scores[i]} / ${guna.max}`,
        status: t(statusOf(i)),
      })),
      notes: [...(range ? [t(COPY.noon)] : []), ...extraNotes, t(COPY.mangalNote), t(COPY.advice)],
      footer: pageUrl.replace("https://", ""),
      fontFamily: getComputedStyle(sectionRef.current ?? document.body).fontFamily,
    });
  }

  async function withPdf(onReady: (file: File) => void | Promise<void>) {
    setPdf("busy");
    try {
      await onReady(await makePdf());
      setPdf("idle");
    } catch (error) {
      console.error("[kundli-report]", error);
      setPdf("failed");
    }
  }

  return (
    <section ref={sectionRef} lang={lang} aria-labelledby="match-result" className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="match-result" className="text-2xl text-main-dark">{t(COPY.heading)}</h2>
        <LanguageToggle lang={lang} onChange={setLang} />
      </div>

      <div className="mt-5 rounded-lg bg-main-light px-4 py-5 text-center">
        <p className="text-5xl font-semibold text-main-dark">{scoreText}</p>
        <p className="mt-1 text-sm text-gray-700">{t(COPY.outOf)}</p>
        <p className="mt-3 text-lg font-semibold text-gray-800">{t(verdict)}</p>
        <p className="mt-1 text-sm text-gray-700">{t(range ? COPY.range : band.detail)}</p>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Person title={t(COPY.groom)} person={result.groom} t={t} />
        <Person title={t(COPY.bride)} person={result.bride} t={t} />
      </div>
      <p className="mt-3 text-sm text-gray-600">{t(COPY.mangalNote)}</p>

      <h3 className="mt-8 text-xl text-main-dark">{t(COPY.table)}</h3>
      {range && <p className="mt-1 text-sm text-gray-600">{t(COPY.noon)}</p>}
      <ul className="mt-3 divide-y divide-gray-200 border-y border-gray-200">
        {gunas.map((guna, i) => {
          const score = result.scores[i];
          const extra = note(i);
          return (
            <li key={guna.name.en} className="flex items-start justify-between gap-4 py-3">
              <div className="min-w-0">
                <p className="font-semibold text-gray-800">{t(guna.name)}</p>
                <p className="text-sm text-gray-600">{t(guna.about)}</p>
                {extra && <p className="mt-1 text-sm text-main-darker">{t(extra)}</p>}
              </div>
              <div className="shrink-0 text-right">
                <p className="font-semibold text-main-dark">{score} / {guna.max}</p>
                <p className="text-xs text-gray-600">{t(statusOf(i))}</p>
              </div>
            </li>
          );
        })}
      </ul>

      <p className="mt-5 text-sm text-gray-700">{t(COPY.advice)}</p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <ShareButton text={shareText} url={pageUrl} label={t(COPY.share)} whatsappLabel={t(COPY.whatsapp)} />
        <button type="button" disabled={pdf === "busy"} onClick={() => withPdf(downloadFile)} className={OUTLINE_BUTTON}>
          <FontAwesomeIcon icon={faFilePdf} className="h-5 w-5" />
          {pdf === "busy" ? t(COPY.making) : t(COPY.download)}
        </button>
        {canSharePdf() && (
          <button
            type="button"
            disabled={pdf === "busy"}
            onClick={() => withPdf((file) => openShareMenu({ files: [file], title: t(COPY.reportTitle) }))}
            className={OUTLINE_BUTTON}
          >
            <FontAwesomeIcon icon={faShareNodes} className="h-5 w-5" />
            {t(COPY.sharePdf)}
          </button>
        )}
        {!showDates && (
          <button
            type="button"
            onClick={() => setShowDates(true)}
            className={OUTLINE_BUTTON}
          >
            {t(COPY.dates)}
          </button>
        )}
        <Link href="/e-invites" className={OUTLINE_BUTTON}>
          {t(COPY.invites)}
        </Link>
      </div>
      <p className="mt-2 text-sm text-gray-600">{t(COPY.shareNote)}</p>
      {pdf === "failed" && (
        <p role="alert" className="mt-2 text-sm font-medium text-main-darker">{t(COPY.pdfFailed)}</p>
      )}

      {showDates && (
        <div className="mt-8 border-t border-gray-200 pt-8">
          <WeddingDates groom={result.groom.possible} bride={result.bride.possible} lang={lang} />
        </div>
      )}
    </section>
  );
}

function downloadFile(file: File) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(file);
  link.download = file.name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 60_000);
}

/** Phones can share a file directly; many desktop browsers cannot. */
function canSharePdf() {
  const sample = new File(["%PDF"], "report.pdf", { type: "application/pdf" });
  return typeof navigator.canShare === "function" && navigator.canShare({ files: [sample] });
}

/** "21:10" -> "9:10 PM" */
function formatTime(time: string) {
  const [hour, minute] = time.split(":").map(Number);
  return `${hour % 12 || 12}:${String(minute).padStart(2, "0")} ${hour < 12 ? "AM" : "PM"}`;
}

function personRows(person: PersonResult, t: (text: Text) => string): [string, string][] {
  return [
    [t(COPY.rashi), t(rashis[person.rashi])],
    [t(COPY.star), `${t(nakshatras[person.nakshatra])}, ${t(COPY.pada)} ${person.pada}`],
    [t(COPY.mangal), t(MANGAL[person.mangal])],
  ];
}

function Person({ title, person, t }: { title: string; person: PersonResult; t: (text: Text) => string }) {
  const rows = personRows(person, t);
  return (
    <div className="rounded-lg border border-gray-200 p-4">
      <h3 className="font-semibold text-main-dark">{title}</h3>
      <dl className="mt-2 space-y-2 text-sm">
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt className="text-gray-500">{label}</dt>
            <dd className="text-gray-800">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
