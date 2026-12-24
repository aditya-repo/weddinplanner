import { Baloo_2, Kalam, Laila, Mukta, Tiro_Devanagari_Hindi, Yatra_One } from "next/font/google";

// Every font here covers both English and Hindi. A font is only downloaded once it is used.
const mukta = Mukta({ weight: ["400", "600"], subsets: ["latin", "devanagari"], preload: false });
const tiro = Tiro_Devanagari_Hindi({ weight: "400", subsets: ["latin", "devanagari"], preload: false });
const laila = Laila({ weight: ["400", "600"], subsets: ["latin", "devanagari"], preload: false });
const kalam = Kalam({ weight: ["400", "700"], subsets: ["latin", "devanagari"], preload: false });
const baloo = Baloo_2({ weight: ["400", "600"], subsets: ["latin", "devanagari"], preload: false });
const yatra = Yatra_One({ weight: "400", subsets: ["latin", "devanagari"], preload: false });

export const biodataFonts = [
  { id: "mukta", name: "Simple", family: mukta.style.fontFamily },
  { id: "tiro", name: "Classic", family: tiro.style.fontFamily },
  { id: "laila", name: "Elegant", family: laila.style.fontFamily },
  { id: "kalam", name: "Handwritten", family: kalam.style.fontFamily },
  { id: "baloo", name: "Rounded", family: baloo.style.fontFamily },
  { id: "yatra", name: "Decorative", family: yatra.style.fontFamily },
];
