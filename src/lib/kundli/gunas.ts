export type Lang = "en" | "hi";
export type Text = Record<Lang, string>;

export type Guna = { name: Text; max: number; about: Text };

/** The eight gunas, in the order the calculation returns them. */
export const gunas: Guna[] = [
  {
    name: { en: "Varna", hi: "वर्ण" },
    max: 1,
    about: {
      en: "Attitude to work and duty, read from the Moon signs.",
      hi: "काम और कर्तव्य के प्रति सोच, जो चंद्र राशि से देखी जाती है।",
    },
  },
  {
    name: { en: "Vashya", hi: "वश्य" },
    max: 2,
    about: {
      en: "Mutual attraction and how easily the couple adapts to each other.",
      hi: "आपसी आकर्षण और एक-दूसरे के अनुसार ढलने की क्षमता।",
    },
  },
  {
    name: { en: "Tara", hi: "तारा" },
    max: 3,
    about: {
      en: "Well-being and good fortune, counted between the two birth stars.",
      hi: "सुख और सौभाग्य, जो दोनों के जन्म नक्षत्रों की गिनती से देखा जाता है।",
    },
  },
  {
    name: { en: "Yoni", hi: "योनि" },
    max: 4,
    about: {
      en: "Physical closeness and natural comfort with each other.",
      hi: "शारीरिक निकटता और एक-दूसरे के साथ सहजता।",
    },
  },
  {
    name: { en: "Graha Maitri", hi: "ग्रह मैत्री" },
    max: 5,
    about: {
      en: "Friendship and shared thinking, from the lords of the Moon signs.",
      hi: "मित्रता और विचारों का मेल, जो राशि स्वामियों से देखा जाता है।",
    },
  },
  {
    name: { en: "Gana", hi: "गण" },
    max: 6,
    about: {
      en: "Temperament: Deva, Manushya or Rakshasa.",
      hi: "स्वभाव: देव, मनुष्य या राक्षस गण।",
    },
  },
  {
    name: { en: "Bhakoot", hi: "भकूट" },
    max: 7,
    about: {
      en: "Affection, family life and prosperity, from the distance between the Moon signs.",
      hi: "प्रेम, पारिवारिक जीवन और समृद्धि, जो दोनों राशियों की दूरी से देखी जाती है।",
    },
  },
  {
    name: { en: "Nadi", hi: "नाड़ी" },
    max: 8,
    about: {
      en: "Health and children in tradition. It carries the most points.",
      hi: "परंपरा में स्वास्थ्य और संतान से जुड़ा गुण। इसके अंक सबसे अधिक हैं।",
    },
  },
];

export type Band = { min: number; range: string; label: Text; detail: Text };

/** Highest band first. */
export const scoreBands: Band[] = [
  {
    min: 32,
    range: "32 to 36",
    label: { en: "Excellent match", hi: "उत्तम मिलान" },
    detail: {
      en: "Almost all the gunas agree.",
      hi: "लगभग सभी गुण मिलते हैं।",
    },
  },
  {
    min: 25,
    range: "25 to 31.5",
    label: { en: "Very good match", hi: "बहुत अच्छा मिलान" },
    detail: {
      en: "Most of the gunas agree.",
      hi: "अधिकतर गुण मिलते हैं।",
    },
  },
  {
    min: 18,
    range: "18 to 24.5",
    label: { en: "Acceptable match", hi: "स्वीकार्य मिलान" },
    detail: {
      en: "The score meets the traditional minimum of 18.",
      hi: "अंक परंपरागत न्यूनतम 18 को पूरा करते हैं।",
    },
  },
  {
    min: 0,
    range: "Below 18",
    label: { en: "Low score", hi: "कम अंक" },
    detail: {
      en: "The score is below the traditional minimum of 18. Many families then ask a pandit to study both charts fully.",
      hi: "अंक परंपरागत न्यूनतम 18 से कम हैं। ऐसे में कई परिवार पंडित जी से दोनों कुंडलियों का पूरा अध्ययन करवाते हैं।",
    },
  },
];

export const bandFor = (score: number) => scoreBands.find((b) => score >= b.min) ?? scoreBands[scoreBands.length - 1];

export const nakshatras: Text[] = (
  [
    ["Ashwini", "अश्विनी"], ["Bharani", "भरणी"], ["Krittika", "कृत्तिका"], ["Rohini", "रोहिणी"],
    ["Mrigashira", "मृगशिरा"], ["Ardra", "आर्द्रा"], ["Punarvasu", "पुनर्वसु"], ["Pushya", "पुष्य"],
    ["Ashlesha", "आश्लेषा"], ["Magha", "मघा"], ["Purva Phalguni", "पूर्वा फाल्गुनी"], ["Uttara Phalguni", "उत्तरा फाल्गुनी"],
    ["Hasta", "हस्त"], ["Chitra", "चित्रा"], ["Swati", "स्वाति"], ["Vishakha", "विशाखा"],
    ["Anuradha", "अनुराधा"], ["Jyeshtha", "ज्येष्ठा"], ["Mula", "मूल"], ["Purva Ashadha", "पूर्वाषाढ़ा"],
    ["Uttara Ashadha", "उत्तराषाढ़ा"], ["Shravana", "श्रवण"], ["Dhanishta", "धनिष्ठा"], ["Shatabhisha", "शतभिषा"],
    ["Purva Bhadrapada", "पूर्वा भाद्रपद"], ["Uttara Bhadrapada", "उत्तरा भाद्रपद"], ["Revati", "रेवती"],
  ] as const
).map(([en, hi]) => ({ en, hi }));

export const rashis: Text[] = (
  [
    ["Mesha (Aries)", "मेष"], ["Vrishabha (Taurus)", "वृषभ"], ["Mithuna (Gemini)", "मिथुन"], ["Karka (Cancer)", "कर्क"],
    ["Simha (Leo)", "सिंह"], ["Kanya (Virgo)", "कन्या"], ["Tula (Libra)", "तुला"], ["Vrishchika (Scorpio)", "वृश्चिक"],
    ["Dhanu (Sagittarius)", "धनु"], ["Makara (Capricorn)", "मकर"], ["Kumbha (Aquarius)", "कुंभ"], ["Meena (Pisces)", "मीन"],
  ] as const
).map(([en, hi]) => ({ en, hi }));
