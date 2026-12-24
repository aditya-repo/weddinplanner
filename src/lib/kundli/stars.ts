/** Traditional facts about the 27 birth stars and 12 Moon signs, in the order of `nakshatras` and `rashis`. */
import type { Text } from "./gunas";

const pair = (row: string): Text => {
  const [en, hi] = row.split("/");
  return { en, hi };
};

const PLANETS = {
  Ketu: "Ketu/केतु",
  Venus: "Venus (Shukra)/शुक्र",
  Sun: "Sun (Surya)/सूर्य",
  Moon: "Moon (Chandra)/चंद्र",
  Mars: "Mars (Mangal)/मंगल",
  Rahu: "Rahu/राहु",
  Jupiter: "Jupiter (Guru)/गुरु",
  Saturn: "Saturn (Shani)/शनि",
  Mercury: "Mercury (Budh)/बुध",
};
const planet = (name: keyof typeof PLANETS) => pair(PLANETS[name]);

/** The star lords repeat every nine stars. */
const STAR_LORDS = ["Ketu", "Venus", "Sun", "Moon", "Mars", "Rahu", "Jupiter", "Saturn", "Mercury"] as const;
export const nakshatraLord = (star: number) => planet(STAR_LORDS[star % 9]);

const SIGN_LORDS = ["Mars", "Venus", "Mercury", "Moon", "Sun", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Saturn", "Jupiter"] as const;
export const rashiLord = (sign: number) => planet(SIGN_LORDS[sign]);

const ELEMENTS = ["Fire/अग्नि", "Earth/पृथ्वी", "Air/वायु", "Water/जल"].map(pair);
export const rashiElement = (sign: number) => ELEMENTS[sign % 4];

export const GANAS = ["Deva/देव", "Manushya/मनुष्य", "Rakshasa/राक्षस"].map(pair);
/** 0 Deva, 1 Manushya, 2 Rakshasa */
export const nakshatraGana = [0, 1, 2, 1, 0, 1, 0, 0, 2, 2, 1, 1, 0, 2, 0, 2, 0, 2, 2, 1, 1, 0, 2, 2, 1, 1, 0];

export const NADIS = ["Aadi/आदि", "Madhya/मध्य", "Antya/अंत्य"].map(pair);
/** Aadi, Madhya, Antya, then back again: 0 1 2 2 1 0 */
export const nakshatraNadi = Array.from({ length: 27 }, (_, i) => [0, 1, 2, 2, 1, 0][i % 6]);

export const nakshatraDeity: Text[] = [
  "Ashwini Kumaras/अश्विनी कुमार", "Yama/यम", "Agni/अग्नि", "Brahma/ब्रह्मा", "Soma (Chandra)/सोम (चंद्र)", "Rudra/रुद्र",
  "Aditi/अदिति", "Brihaspati/बृहस्पति", "Nagas/नाग", "Pitris (ancestors)/पितर", "Bhaga/भग", "Aryaman/अर्यमा",
  "Savitar (Surya)/सविता (सूर्य)", "Tvashtar (Vishwakarma)/त्वष्टा (विश्वकर्मा)", "Vayu/वायु", "Indra and Agni/इंद्र और अग्नि", "Mitra/मित्र", "Indra/इंद्र",
  "Nirriti/निरृति", "Apas (Water)/आपः (जल)", "Vishvadevas/विश्वेदेव", "Vishnu/विष्णु", "Vasus/वसु", "Varuna/वरुण",
  "Aja Ekapada/अज एकपाद", "Ahirbudhnya/अहिर्बुध्न्य", "Pushan/पूषा",
].map(pair);

/** The name sound for each of the four padas of every star. */
export const nameSounds: Text[][] = [
  ["Chu/चू", "Che/चे", "Cho/चो", "La/ला"],
  ["Li/ली", "Lu/लू", "Le/ले", "Lo/लो"],
  ["A/अ", "I/ई", "U/उ", "E/ए"],
  ["O/ओ", "Va/वा", "Vi/वी", "Vu/वू"],
  ["Ve/वे", "Vo/वो", "Ka/का", "Ki/की"],
  ["Ku/कू", "Gha/घ", "Nga/ङ", "Chha/छ"],
  ["Ke/के", "Ko/को", "Ha/हा", "Hi/ही"],
  ["Hu/हू", "He/हे", "Ho/हो", "Da/डा"],
  ["Di/डी", "Du/डू", "De/डे", "Do/डो"],
  ["Ma/मा", "Mi/मी", "Mu/मू", "Me/मे"],
  ["Mo/मो", "Ta/टा", "Ti/टी", "Tu/टू"],
  ["Te/टे", "To/टो", "Pa/पा", "Pi/पी"],
  ["Pu/पू", "Sha/ष", "Na/ण", "Tha/ठ"],
  ["Pe/पे", "Po/पो", "Ra/रा", "Ri/री"],
  ["Ru/रू", "Re/रे", "Ro/रो", "Ta/ता"],
  ["Ti/ती", "Tu/तू", "Te/ते", "To/तो"],
  ["Na/ना", "Ni/नी", "Nu/नू", "Ne/ने"],
  ["No/नो", "Ya/या", "Yi/यी", "Yu/यू"],
  ["Ye/ये", "Yo/यो", "Bha/भा", "Bhi/भी"],
  ["Bhu/भू", "Dha/धा", "Pha/फा", "Dha/ढा"],
  ["Bhe/भे", "Bho/भो", "Ja/जा", "Ji/जी"],
  ["Khi/खी", "Khu/खू", "Khe/खे", "Kho/खो"],
  ["Ga/गा", "Gi/गी", "Gu/गू", "Ge/गे"],
  ["Go/गो", "Sa/सा", "Si/सी", "Su/सू"],
  ["Se/से", "So/सो", "Da/दा", "Di/दी"],
  ["Du/दू", "Tha/थ", "Jha/झ", "Na/ञ"],
  ["De/दे", "Do/दो", "Cha/चा", "Chi/ची"],
].map((star) => star.map(pair));

/** Nine padas make one sign, so star and pada give the sign. `pada` is 1 to 4. */
export const rashiOfPada = (star: number, pada: number) => Math.floor((star * 4 + pada - 1) / 9);

/** The nine name sounds of a Moon sign. */
export const rashiSounds = (sign: number): Text[] =>
  Array.from({ length: 9 }, (_, i) => nameSounds[Math.floor((sign * 9 + i) / 4)][(sign * 9 + i) % 4]);

/** The signs a star falls in: one, or two when it crosses a border. */
export const rashisOfStar = (star: number) => [...new Set([rashiOfPada(star, 1), rashiOfPada(star, 4)])];
