import { Cormorant_Garamond } from "next/font/google";

const cormorant = Cormorant_Garamond({ weight: "600", subsets: ["latin"], display: "swap" });

/** "Weddinplanner.com" for the red header bars: 26px mobile (22px under 350px wide, to fit), 30px tablet, 36px desktop. */
export default function HeaderBrandText() {
  return (
    <span
      className={`${cormorant.className} whitespace-nowrap text-[26px] leading-7 max-[349px]:text-[22px] tracking-[0.3px] text-[#FFF8EF] md:text-[30px] md:leading-none lg:text-[36px]`}
    >
      Weddin<span className="text-[#F4D58D]">planner</span>
      <span className="text-[0.65em]">.com</span>
    </span>
  );
}
