import { KUNDLI_MATCHING_PATH, NAKSHATRA_CALCULATOR_PATH, WEDDING_DATE_FINDER_PATH } from "@/lib/muhurat-links";
import CalculatorPage, { calculatorMetadata, CalculatorSection, ReferenceTable, type CalculatorInfo } from "@/ui/kundli/calculator-page";
import { TextLink } from "@/ui/muhurat/muhurat-2027-parts";

const info: CalculatorInfo = {
  mode: "mangal",
  name: "Mangal Dosha Calculator",
  title: "Mangal Dosha Calculator | Free Manglik Check",
  description:
    "Check if you are Manglik by date, time and place of birth, free. See Mars counted from the Lagna, Moon and Venus, with the result in Hindi and English.",
};

export const metadata = calculatorMetadata(info);

const faqs = [
  {
    question: "How do I know if I am Manglik?",
    answer:
      "Enter your birth details above. You are called Manglik when Mars is in the 1st, 2nd, 4th, 7th, 8th or 12th house. The strongest sign is when this is counted from the Lagna.",
  },
  {
    question: "Why is the birth time needed?",
    answer:
      "Mangal Dosha is mainly counted from the Lagna, the sign rising at birth. It changes about every two hours, so the result is not reliable without the time.",
  },
  {
    question: "What is Anshik (partial) Mangal Dosha?",
    answer:
      "It is a common name for a milder form. Here it means that Mars is in one of these houses from the Moon or Venus, but not from the Lagna. Some pandits use other rules.",
  },
  {
    question: "Can a Manglik marry a non-Manglik?",
    answer:
      "Many couples do. Families who follow the tradition usually ask a pandit to study both charts, because several exceptions can reduce or cancel the dosha. When both partners have it, many traditions consider it balanced.",
  },
  {
    question: "Why does another website give a different result?",
    answer:
      "Some websites count only from the Lagna, some leave out the 1st or 2nd house, and some apply different exceptions. The table in your result shows each count, so you can compare.",
  },
];

export default function MangalDoshaCalculatorPage() {
  return (
    <CalculatorPage
      info={info}
      heading="Mangal Dosha Calculator (Manglik Check)"
      intro="Enter your birth details to see whether Mangal Dosha is present, mild or cancelled in your chart, and exactly which house Mars is counted in."
      faqs={faqs}
    >
      <CalculatorSection id="what-is-mangal-dosha" title="What Is Mangal Dosha?">
        <p>
          Mangal Dosha, also called Manglik Dosha or Kuja Dosha, is a traditional check on where Mars (Mangal) sits in a birth
          chart. It is looked at before marriage because these houses are linked with the self, family, home, marriage and
          married life.
        </p>
      </CalculatorSection>
      <CalculatorSection id="how-it-is-checked" title="How This Calculator Checks It">
        <ReferenceTable
          head={["Result", "What it means"]}
          rows={[
            ["Present", "Mars is in the 1st, 2nd, 4th, 7th, 8th or 12th house from the Lagna."],
            ["Mild (Anshik)", "Mars is in one of those houses from the Moon or Venus, but not from the Lagna."],
            ["Cancelled", "Mars is in one of those houses but in its own or exalted sign: Aries, Scorpio or Capricorn."],
            ["Not present", "Mars is in none of those houses from the Lagna, the Moon or Venus."],
          ]}
        />
      </CalculatorSection>
      <CalculatorSection id="do-not-worry" title="Is Mangal Dosha Something to Worry About?">
        <p>
          Not on its own. Six of the 12 houses count, and there are three starting points, so most charts show Mars in one of
          them from at least one point. It is a matter of faith and tradition, not a prediction about your marriage.
        </p>
        <p className="mt-4">
          Traditions also differ on the rules and exceptions. If your family follows them, ask a pandit to read both charts
          together before deciding anything.
        </p>
      </CalculatorSection>
      <CalculatorSection id="mangal-next" title="Next Step">
        <p>
          Use <TextLink href={KUNDLI_MATCHING_PATH}>Kundli Matching</TextLink> to check both partners together with the 36 gunas,
          find your birth star with the <TextLink href={NAKSHATRA_CALCULATOR_PATH}>Nakshatra Calculator</TextLink>, or choose a
          date with the <TextLink href={WEDDING_DATE_FINDER_PATH}>Wedding Date Finder</TextLink>.
        </p>
      </CalculatorSection>
    </CalculatorPage>
  );
}
