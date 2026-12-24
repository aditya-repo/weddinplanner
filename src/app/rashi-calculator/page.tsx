import { rashis } from "@/lib/kundli/gunas";
import { rashiElement, rashiLord, rashiSounds } from "@/lib/kundli/stars";
import { KUNDLI_MATCHING_PATH, NAKSHATRA_CALCULATOR_PATH, WEDDING_DATE_FINDER_PATH } from "@/lib/muhurat-links";
import CalculatorPage, { BothScripts, calculatorMetadata, CalculatorSection, ReferenceTable, type CalculatorInfo } from "@/ui/kundli/calculator-page";
import { TextLink } from "@/ui/muhurat/muhurat-2027-parts";

const info: CalculatorInfo = {
  mode: "rashi",
  name: "Rashi Calculator",
  title: "Rashi Calculator by Date of Birth | Free Moon Sign",
  description:
    "Find your Rashi (Moon sign) by date, time and place of birth, free. See your sign lord, element, birth star and name letters in Hindi and English.",
};

export const metadata = calculatorMetadata(info);

const faqs = [
  {
    question: "How do I find my Rashi by date of birth?",
    answer:
      "Enter your date, time and place of birth above. The calculator finds which of the 12 signs the Moon was in at that moment. That sign is your Rashi.",
  },
  {
    question: "Can I find my Rashi without the birth time?",
    answer:
      "Often, yes. The Moon stays in one sign for a little over two days. Tick “I don't know the time”: if the Moon changed sign that day, you will see both possible Rashis.",
  },
  {
    question: "Why is my Rashi different from my zodiac sign?",
    answer:
      "The zodiac sign in Western horoscopes comes from the Sun and uses a different starting point for the signs. Rashi in Indian astrology comes from the Moon, so the two are often different.",
  },
  {
    question: "Which Rashi is used for marriage?",
    answer:
      "The Moon sign. It is used for Varna, Vashya, Graha Maitri and Bhakoot in kundli matching, and for Chandra Bala when choosing a wedding date.",
  },
];

export default function RashiCalculatorPage() {
  return (
    <CalculatorPage
      info={info}
      heading="Rashi Calculator by Date of Birth"
      intro="Enter your birth details to find your Rashi, the sign the Moon was in when you were born. You also get your sign lord, birth star and name letters."
      faqs={faqs}
    >
      <CalculatorSection id="what-is-rashi" title="What Is Rashi?">
        <p>
          Rashi, or Chandra Rashi, is your Moon sign. Indian astrology divides the sky into 12 equal signs, and the Moon passes
          through all of them in about 27 days. This calculator uses the Lahiri ayanamsa, which is widely used in India.
        </p>
      </CalculatorSection>
      <CalculatorSection id="rashi-list" title="All 12 Rashis with Lords and Name Letters">
        <p>Many families choose a child&apos;s first letter from the Rashi or, more exactly, from the birth star&apos;s pada.</p>
        <ReferenceTable
          head={["Rashi", "Lord", "Element", "Name letters"]}
          rows={rashis.map((r, i) => [
            <BothScripts key="r" text={r} />,
            rashiLord(i).en,
            rashiElement(i).en,
            <BothScripts
              key="s"
              text={{ en: [...new Set(rashiSounds(i).map((s) => s.en))].join(", "), hi: rashiSounds(i).map((s) => s.hi).join(", ") }}
            />,
          ])}
        />
      </CalculatorSection>
      <CalculatorSection id="rashi-marriage" title="How Rashi Is Used for Marriage">
        <p>
          Both partners&apos; Rashis are compared in <TextLink href={KUNDLI_MATCHING_PATH}>Kundli Matching</TextLink>. They also
          help choose a day when the Moon is well placed for you both, which
          the <TextLink href={WEDDING_DATE_FINDER_PATH}>Wedding Date Finder</TextLink> checks. For your star&apos;s gana and
          nadi, use the <TextLink href={NAKSHATRA_CALCULATOR_PATH}>Nakshatra Calculator</TextLink>.
        </p>
      </CalculatorSection>
    </CalculatorPage>
  );
}
