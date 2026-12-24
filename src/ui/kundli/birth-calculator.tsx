"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { nakshatras, rashis, type Lang, type Text } from "@/lib/kundli/gunas";
import type { BirthReading, MangalReference, MangalStatus } from "@/lib/kundli/match";
import {
  GANAS,
  NADIS,
  nakshatraDeity,
  nakshatraGana,
  nakshatraLord,
  nakshatraNadi,
  nameSounds,
  rashiElement,
  rashiLord,
  rashiSounds,
} from "@/lib/kundli/stars";
import { KUNDLI_MATCHING_PATH } from "@/lib/muhurat-links";
import { BirthCityList, BirthFields, EMPTY_BIRTH, readBirthForm, type BirthErrors, type BirthForm } from "./birth-fields";
import LanguageToggle from "./language-toggle";
import ShareButton, { OUTLINE_BUTTON } from "./share-button";

export type CalculatorMode = "rashi" | "nakshatra" | "mangal";

const BUTTON: Record<CalculatorMode, string> = {
  rashi: "Find my Rashi",
  nakshatra: "Find my Nakshatra",
  mangal: "Check Mangal Dosha",
};

const COPY = {
  rashi: { en: "Your Moon sign (Rashi)", hi: "आपकी चंद्र राशि" },
  nakshatra: { en: "Your birth star (Nakshatra)", hi: "आपका जन्म नक्षत्र" },
  mangal: { en: "Your Mangal Dosha result", hi: "आपका मंगल दोष परिणाम" },
  or: { en: "or", hi: "या" },
  depends: {
    en: "The Moon changed position that day, so the answer depends on the birth time. Try to find the exact time.",
    hi: "उस दिन चंद्रमा ने स्थान बदला था, इसलिए परिणाम जन्म समय पर निर्भर है। सटीक समय पता करने की कोशिश करें।",
  },
  sameAllDay: {
    en: "You did not enter a birth time, but the answer is the same for that whole day.",
    hi: "आपने जन्म समय नहीं दिया, पर उस पूरे दिन के लिए परिणाम यही है।",
  },
  moonSign: { en: "Moon sign", hi: "चंद्र राशि" },
  star: { en: "Birth star", hi: "जन्म नक्षत्र" },
  pada: { en: "Pada", hi: "चरण" },
  signLord: { en: "Sign lord", hi: "राशि स्वामी" },
  starLord: { en: "Star lord", hi: "नक्षत्र स्वामी" },
  element: { en: "Element", hi: "तत्व" },
  deity: { en: "Deity", hi: "देवता" },
  gana: { en: "Gana", hi: "गण" },
  nadi: { en: "Nadi", hi: "नाड़ी" },
  sounds: { en: "Name letters for this sign", hi: "इस राशि के नाम अक्षर" },
  sound: { en: "Name letter for your pada", hi: "आपके चरण का नाम अक्षर" },
  starSounds: { en: "Name letters for this star", hi: "इस नक्षत्र के नाम अक्षर" },
  counted: { en: "Mars counted from", hi: "मंगल की गणना" },
  house: { en: "House", hi: "भाव" },
  result: { en: "Mangal Dosha house?", hi: "मंगल दोष का भाव?" },
  yes: { en: "Yes", hi: "हाँ" },
  no: { en: "No", hi: "नहीं" },
  advice: {
    en: "This is a traditional guide, not a prediction. Rules differ between traditions, so please confirm with your family pandit.",
    hi: "यह परंपरागत मार्गदर्शन है, भविष्यवाणी नहीं। नियम परंपरा के अनुसार बदलते हैं, इसलिए पंडित जी से पुष्टि करें।",
  },
  match: { en: "Match two kundlis", hi: "कुंडली मिलान करें" },
  share: { en: "Share result", hi: "परिणाम साझा करें" },
  whatsapp: { en: "Share on WhatsApp", hi: "WhatsApp पर भेजें" },
} satisfies Record<string, Text>;

const REFERENCES: Record<MangalReference, Text> = {
  Lagna: { en: "Lagna (rising sign)", hi: "लग्न से" },
  Moon: { en: "Moon", hi: "चंद्र से" },
  Venus: { en: "Venus", hi: "शुक्र से" },
};

const VERDICTS: Record<Exclude<MangalStatus, "unknown">, { title: Text; detail: Text }> = {
  none: {
    title: { en: "No Mangal Dosha", hi: "मंगल दोष नहीं है" },
    detail: {
      en: "Mars is not in a Mangal Dosha house from the Lagna, the Moon or Venus.",
      hi: "लग्न, चंद्र या शुक्र से मंगल किसी मंगल दोष वाले भाव में नहीं है।",
    },
  },
  mild: {
    title: { en: "Mild (Anshik) Mangal Dosha", hi: "आंशिक मंगल दोष" },
    detail: {
      en: "It is seen from the Moon or Venus, but not from the Lagna. This is treated as the lighter form.",
      hi: "यह चंद्र या शुक्र से दिखता है, लग्न से नहीं। इसे हल्का माना जाता है।",
    },
  },
  strong: {
    title: { en: "Mangal Dosha is present", hi: "मंगल दोष है" },
    detail: {
      en: "Mars is in a Mangal Dosha house from the Lagna. Many people have this, and many traditions consider it balanced when both partners do.",
      hi: "लग्न से मंगल, मंगल दोष वाले भाव में है। यह बहुत लोगों की कुंडली में होता है, और दोनों की कुंडली में होने पर कई परंपराएँ इसे संतुलित मानती हैं।",
    },
  },
  cancelled: {
    title: { en: "Mangal Dosha is cancelled", hi: "मंगल दोष निरस्त है" },
    detail: {
      en: "Mars is in a Mangal Dosha house, but it is in its own or exalted sign (Aries, Scorpio or Capricorn), which cancels it in many traditions.",
      hi: "मंगल दोष वाले भाव में मंगल है, पर वह अपनी या उच्च राशि (मेष, वृश्चिक या मकर) में है, जिससे कई परंपराओं में दोष निरस्त माना जाता है।",
    },
  },
};

export default function BirthCalculator({ mode, pageUrl }: { mode: CalculatorMode; pageUrl: string }) {
  const [form, setForm] = useState<BirthForm>(EMPTY_BIRTH);
  const [errors, setErrors] = useState<BirthErrors>({});
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const [reading, setReading] = useState<BirthReading | null>(null);
  const [lang, setLang] = useState<Lang>("en");
  const resultRef = useRef<HTMLDivElement>(null);
  const timeRequired = mode === "mangal";

  useEffect(() => {
    if (!reading) return;
    resultRef.current?.focus({ preventScroll: true });
    resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [reading]);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    const { errors: found, birth } = readBirthForm("birth", form, timeRequired);
    setErrors(found);
    setFailed(false);
    const firstError = Object.keys(found)[0];
    if (firstError || !birth) {
      if (firstError) document.getElementById(firstError)?.focus();
      return;
    }
    setBusy(true);
    try {
      const { readBirth } = await import("@/lib/kundli/match");
      setReading(readBirth(birth));
    } catch (error) {
      console.error("[birth-calculator]", error);
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <form onSubmit={submit} noValidate className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm sm:p-6">
        <div className="max-w-md">
          <BirthFields
            id="birth"
            title="Birth details"
            showName={false}
            timeRequired={timeRequired}
            value={form}
            errors={errors}
            onChange={(change) => {
              setForm((prev) => ({ ...prev, ...change }));
              setReading(null);
            }}
          />
        </div>
        <BirthCityList />
        <button type="submit" disabled={busy} className="mt-6 w-full rounded-md bg-main-dark px-6 py-3 text-base font-semibold text-white hover:bg-main-darker disabled:opacity-70 sm:w-auto">
          {busy ? "Working it out…" : BUTTON[mode]}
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

      {reading && (
        <div
          ref={resultRef}
          tabIndex={-1}
          id="birth-result"
          lang={lang}
          className="mt-8 scroll-mt-24 rounded-lg border border-gray-200 bg-white p-4 shadow-sm focus:outline-none sm:p-6"
        >
          <Result mode={mode} reading={reading} timeKnown={!form.unknownTime} lang={lang} onLang={setLang} pageUrl={pageUrl} />
        </div>
      )}
    </>
  );
}

function Result({
  mode,
  reading,
  timeKnown,
  lang,
  onLang,
  pageUrl,
}: {
  mode: CalculatorMode;
  reading: BirthReading;
  timeKnown: boolean;
  lang: Lang;
  onLang: (lang: Lang) => void;
  pageUrl: string;
}) {
  const t = (text: Text) => text[lang];
  const signs = [...new Set(reading.possible.map((p) => p.rashi))];
  const stars = [...new Set(reading.possible.map((p) => p.nakshatra))];
  const either = (names: Text[]) => names.map(t).join(` ${t(COPY.or)} `);
  const sounds = (list: Text[]) => [...new Set(list.map(t))].join(", ");

  const signText = either(signs.map((s) => rashis[s]));
  const starText = either(stars.map((s) => nakshatras[s]));
  const pada: [string, string][] = timeKnown ? [[t(COPY.pada), String(reading.pada)]] : [];

  let title: string;
  let detail = "";
  let rows: [string, string][] = [];
  if (mode === "mangal") {
    // The form always asks for the time here, so "unknown" cannot happen.
    const verdict = VERDICTS[reading.mangal === "unknown" ? "none" : reading.mangal];
    title = t(verdict.title);
    detail = t(verdict.detail);
  } else {
    const possible = mode === "rashi" ? signs : stars;
    title = mode === "rashi" ? signText : starText;
    if (!timeKnown) detail = t(possible.length > 1 ? COPY.depends : COPY.sameAllDay);
    // Details of one sign or star would mislead while two are still possible.
    if (possible.length === 1 && mode === "rashi") {
      const sign = signs[0];
      rows = [
        [t(COPY.signLord), t(rashiLord(sign))],
        [t(COPY.element), t(rashiElement(sign))],
        [t(COPY.star), starText],
        ...pada,
        [t(COPY.sounds), sounds(rashiSounds(sign))],
      ];
    } else if (possible.length === 1) {
      const star = stars[0];
      rows = [
        ...pada,
        [t(COPY.moonSign), signText],
        [t(COPY.starLord), t(nakshatraLord(star))],
        [t(COPY.deity), t(nakshatraDeity[star])],
        [t(COPY.gana), t(GANAS[nakshatraGana[star]])],
        [t(COPY.nadi), t(NADIS[nakshatraNadi[star]])],
        timeKnown
          ? [t(COPY.sound), t(nameSounds[star][reading.pada - 1])]
          : [t(COPY.starSounds), sounds(nameSounds[star])],
      ];
    }
  }

  return (
    <>
      <div className="flex items-start justify-between gap-4">
        <h2 className="text-lg font-semibold text-gray-800">{t(COPY[mode])}</h2>
        <LanguageToggle lang={lang} onChange={onLang} />
      </div>
      <p className="mt-3 text-3xl font-semibold text-main-dark">{title}</p>
      {detail && <p className="mt-2 text-gray-700">{detail}</p>}

      {rows.length > 0 && (
        <dl className="mt-5 grid gap-x-8 sm:grid-cols-2">
          {rows.map(([label, value]) => (
            <div key={label} className="border-t border-gray-200 py-2.5">
              <dt className="text-sm text-gray-500">{label}</dt>
              <dd className="text-gray-800">{value}</dd>
            </div>
          ))}
        </dl>
      )}

      {mode === "mangal" && reading.marsHouses && (
        <table className="mt-5 w-full text-left text-sm">
          <thead className="bg-main-light text-main-dark">
            <tr>
              <th scope="col" className="px-3 py-2 font-semibold">{t(COPY.counted)}</th>
              <th scope="col" className="px-3 py-2 font-semibold">{t(COPY.house)}</th>
              <th scope="col" className="px-3 py-2 font-semibold">{t(COPY.result)}</th>
            </tr>
          </thead>
          <tbody>
            {reading.marsHouses.map((m) => (
              <tr key={m.reference} className="border-t border-gray-200 text-gray-800">
                <td className="px-3 py-2">{t(REFERENCES[m.reference])}</td>
                <td className="px-3 py-2">{m.house}</td>
                <td className={`px-3 py-2 ${m.counts ? "font-semibold text-main-dark" : ""}`}>{t(m.counts ? COPY.yes : COPY.no)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Link href={KUNDLI_MATCHING_PATH} className={OUTLINE_BUTTON}>{t(COPY.match)}</Link>
        <ShareButton text={`${t(COPY[mode])}: ${title}.`} url={pageUrl} label={t(COPY.share)} whatsappLabel={t(COPY.whatsapp)} />
      </div>
      <p className="mt-4 text-sm text-gray-600">{t(COPY.advice)}</p>
    </>
  );
}
