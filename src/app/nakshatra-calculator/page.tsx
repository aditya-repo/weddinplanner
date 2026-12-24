import { nakshatras, rashis } from "@/lib/kundli/gunas";
import { GANAS, NADIS, nakshatraGana, nakshatraLord, nakshatraNadi, nameSounds, rashisOfStar } from "@/lib/kundli/stars";
import { KUNDLI_MATCHING_PATH, RASHI_CALCULATOR_PATH, WEDDING_DATE_FINDER_PATH } from "@/lib/muhurat-links";
import CalculatorPage, { BothScripts, calculatorMetadata, CalculatorSection, ReferenceTable, type CalculatorInfo } from "@/ui/kundli/calculator-page";
import { TextLink } from "@/ui/muhurat/muhurat-2027-parts";

const info: CalculatorInfo = {
  mode: "nakshatra",
  name: "Nakshatra Calculator",
  title: "Nakshatra Calculator | Find Your Birth Star & Pada",
  description:
    "Find your Janma Nakshatra and pada by date, time and place of birth, free. See your gana, nadi, star lord and name letter in Hindi and English.",
};

export const metadata = calculatorMetadata(info);

const faqs = [
  {
    question: "What is my Nakshatra?",
    answer:
      "Your Nakshatra, or Janma Nakshatra, is the star group the Moon was in when you were born. There are 27, and each covers 13°20′ of the sky. Enter your birth details above to find yours.",
  },
  {
    question: "What is a pada?",
    answer:
      "Each Nakshatra has four equal parts called padas or charans. The Moon crosses one in about six hours, so you need the birth time to know your pada. Each pada has its own name letter.",
  },
  {
    question: "Can I find my Nakshatra without the birth time?",
    answer:
      "Sometimes. The Moon changes Nakshatra about once a day, so there are usually two possible answers. Tick “I don't know the time” to see them.",
  },
  {
    question: "Is it a problem if both partners have the same Nakshatra?",
    answer:
      "They will usually share the same Nadi, which many families want to check. Traditional exceptions exist, for example when the padas or Moon signs differ. Match both kundlis and ask your pandit.",
  },
];

export default function NakshatraCalculatorPage() {
  return (
    <CalculatorPage
      info={info}
      heading="Nakshatra Calculator: Find Your Birth Star"
      intro="Enter your birth details to find your Janma Nakshatra and pada, with the gana and nadi used in kundli matching and the name letter for your pada."
      faqs={faqs}
    >
      <CalculatorSection id="nakshatra-list" title="All 27 Nakshatras with Gana, Nadi and Name Letters">
        <p>The name letters are listed in pada order, from the first to the fourth.</p>
        <ReferenceTable
          head={["Nakshatra", "Lord", "Rashi", "Gana", "Nadi", "Name letters"]}
          rows={nakshatras.map((n, i) => [
            <BothScripts key="n" text={n} />,
            nakshatraLord(i).en,
            rashisOfStar(i).map((r) => rashis[r].en.split(" ")[0]).join(", "),
            GANAS[nakshatraGana[i]].en,
            NADIS[nakshatraNadi[i]].en,
            <BothScripts key="s" text={{ en: nameSounds[i].map((s) => s.en).join(", "), hi: nameSounds[i].map((s) => s.hi).join(", ") }} />,
          ])}
        />
      </CalculatorSection>
      <CalculatorSection id="nakshatra-marriage" title="How Nakshatra Is Used for Marriage">
        <p>
          The birth star decides four of the eight gunas in <TextLink href={KUNDLI_MATCHING_PATH}>Kundli Matching</TextLink>:
          Tara, Yoni, Gana and Nadi. Together they carry 21 of the 36 points. It is also used to check Tara Bala when choosing a
          muhurat, which the <TextLink href={WEDDING_DATE_FINDER_PATH}>Wedding Date Finder</TextLink> does for you both.
        </p>
        <p className="mt-4">
          Need only your Moon sign? Use the <TextLink href={RASHI_CALCULATOR_PATH}>Rashi Calculator</TextLink>.
        </p>
      </CalculatorSection>
    </CalculatorPage>
  );
}
