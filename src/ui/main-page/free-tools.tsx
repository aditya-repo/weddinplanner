import {
  BIODATA_MAKER_PATH,
  freeTools,
  KUNDLI_MATCHING_PATH,
  MANGAL_DOSHA_PATH,
  NAKSHATRA_CALCULATOR_PATH,
  RASHI_CALCULATOR_PATH,
  WEDDING_DATE_FINDER_PATH,
} from "@/lib/muhurat-links";
import { faCalendarCheck, faFire, faHeart, faIdCard, faMoon, faStar, type IconDefinition } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";

const DETAILS: Record<string, { icon: IconDefinition; text: string }> = {
  [KUNDLI_MATCHING_PATH]: { icon: faHeart, text: "Match two kundlis on 36 gunas and download the PDF report." },
  [WEDDING_DATE_FINDER_PATH]: { icon: faCalendarCheck, text: "Find 2027 wedding dates that suit both of you." },
  [BIODATA_MAKER_PATH]: { icon: faIdCard, text: "Make a biodata in Hindi or English as a PDF or image." },
  [MANGAL_DOSHA_PATH]: { icon: faFire, text: "Check if you are Manglik and see where Mars is placed." },
  [RASHI_CALCULATOR_PATH]: { icon: faMoon, text: "Find your Moon sign, its lord and name letters." },
  [NAKSHATRA_CALCULATOR_PATH]: { icon: faStar, text: "Find your birth star, pada, gana and nadi." },
};

export default function FreeTools() {
  return (
    <section aria-labelledby="free-tools" className="px-4 mb-8">
      <h2 id="free-tools" className="text-lg text-main-dark font-semibold">Free Wedding Tools</h2>
      <p className="mb-3 text-sm text-gray-600">Free to use, with no sign-up.</p>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
        {freeTools.map(({ name, path }) => {
          const detail = DETAILS[path];
          return (
            <li key={path}>
              <Link
                href={path}
                className="flex h-full flex-col gap-3 rounded-lg border border-gray-200 bg-white p-4 shadow-sm hover:border-main-dark focus-visible:outline-2 focus-visible:outline-main-dark md:flex-row md:items-start md:gap-4"
              >
                {detail && (
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-main-light text-main-dark">
                    <FontAwesomeIcon icon={detail.icon} className="h-5" />
                  </span>
                )}
                <span>
                  <span className="block font-semibold leading-snug text-gray-800">{name}</span>
                  {detail && <span className="mt-1 block text-sm text-gray-600">{detail.text}</span>}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
