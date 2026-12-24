import { DM_Sans } from "next/font/google";

/** Article font. Import it only where it is used: Next.js preloads it on those pages alone. */
export const dmSans = DM_Sans({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"] });
