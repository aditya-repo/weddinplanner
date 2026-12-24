import { nakshatras, rashis, type Lang, type Text } from "@/lib/kundli/gunas";

export type { Lang, Text };

export type Field = {
  id: string;
  label: Text;
  type?: "text" | "date" | "time";
  options?: Text[];
  sample: Text;
};
export type Section = { id: string; title: Text; fields: Field[] };

const MANGLIK: Text[] = [
  { en: "No", hi: "नहीं" },
  { en: "Yes", hi: "हाँ" },
  { en: "Partial (Anshik)", hi: "आंशिक" },
];

const field = (id: string, en: string, hi: string, sampleEn: string, sampleHi: string, extra: Partial<Field> = {}): Field => ({
  id,
  label: { en, hi },
  sample: { en: sampleEn, hi: sampleHi },
  ...extra,
});

/** Every detail a biodata can hold, in printing order. The sample person is made up. */
export const sections: Section[] = [
  {
    id: "personal",
    title: { en: "Personal Details", hi: "व्यक्तिगत विवरण" },
    fields: [
      field("name", "Full Name", "पूरा नाम", "Ananya Sharma", "अनन्या शर्मा"),
      field("dob", "Date of Birth", "जन्म तिथि", "1999-08-14", "1999-08-14", { type: "date" }),
      field("tob", "Time of Birth", "जन्म समय", "07:20", "07:20", { type: "time" }),
      field("pob", "Place of Birth", "जन्म स्थान", "Patna, Bihar", "पटना, बिहार"),
      field("height", "Height", "कद", "5 ft 4 in", "5 फुट 4 इंच"),
      field("religion", "Religion", "धर्म", "Hindu", "हिंदू"),
      field("community", "Caste / Community", "जाति / समुदाय", "", ""),
      field("gotra", "Gotra", "गोत्र", "Kashyap", "कश्यप"),
      field("rashi", "Rashi", "राशि", "3", "3", { options: rashis }),
      field("nakshatra", "Nakshatra", "नक्षत्र", "7", "7", { options: nakshatras }),
      field("manglik", "Manglik", "मांगलिक", "0", "0", { options: MANGLIK }),
    ],
  },
  {
    id: "career",
    title: { en: "Education and Career", hi: "शिक्षा और करियर" },
    fields: [
      field("education", "Education", "शिक्षा", "B.Tech, Computer Science", "बी.टेक, कंप्यूटर साइंस"),
      field("job", "Occupation", "व्यवसाय", "Software Engineer, Bengaluru", "सॉफ्टवेयर इंजीनियर, बेंगलुरु"),
      field("income", "Annual Income", "वार्षिक आय", "", ""),
      field("hobbies", "Hobbies", "रुचियाँ", "Reading, classical music", "पढ़ना, शास्त्रीय संगीत"),
    ],
  },
  {
    id: "family",
    title: { en: "Family Details", hi: "पारिवारिक विवरण" },
    fields: [
      field("father", "Father's Name", "पिता का नाम", "Rajesh Sharma", "राजेश शर्मा"),
      field("fatherJob", "Father's Occupation", "पिता का व्यवसाय", "Bank Manager", "बैंक प्रबंधक"),
      field("mother", "Mother's Name", "माता का नाम", "Sunita Sharma", "सुनीता शर्मा"),
      field("motherJob", "Mother's Occupation", "माता का व्यवसाय", "Teacher", "शिक्षिका"),
      field("brothers", "Brothers", "भाई", "1 (unmarried)", "1 (अविवाहित)"),
      field("sisters", "Sisters", "बहनें", "", ""),
      field("native", "Native Place", "मूल निवास", "Darbhanga, Bihar", "दरभंगा, बिहार"),
    ],
  },
  {
    id: "contact",
    title: { en: "Contact Details", hi: "संपर्क विवरण" },
    fields: [
      field("contact", "Contact Person", "संपर्क व्यक्ति", "Rajesh Sharma (father)", "राजेश शर्मा (पिता)"),
      field("phone", "Phone", "फ़ोन", "", ""),
      field("address", "Address", "पता", "Patna, Bihar", "पटना, बिहार"),
    ],
  },
];

/** The line printed at the very top. */
export const invocations: { id: string; text: Text }[] = [
  { id: "ganesh", text: { en: "|| Shree Ganeshaya Namah ||", hi: "॥ श्री गणेशाय नमः ॥" } },
  { id: "om", text: { en: "|| Om ||", hi: "॥ ॐ ॥" } },
  { id: "radhe", text: { en: "|| Shree Radhe Krishna ||", hi: "॥ श्री राधे कृष्ण ॥" } },
  { id: "jinendra", text: { en: "|| Jai Jinendra ||", hi: "॥ जय जिनेन्द्र ॥" } },
  { id: "waheguru", text: { en: "Waheguru", hi: "वाहेगुरु" } },
  { id: "bismillah", text: { en: "Bismillah", hi: "बिस्मिल्लाह" } },
  { id: "god", text: { en: "By the Grace of God", hi: "ईश्वर की कृपा से" } },
];

export type CustomRow = { label: string; value: string };
export type Biodata = {
  values: Record<string, string>;
  /** Extra rows the visitor added, by section. */
  custom: Record<string, CustomRow[]>;
};

export type PrintSection = { title: string; rows: [label: string, value: string][] };

function printValue(f: Field, value: string, lang: Lang): string {
  if (f.options) return f.options[Number(value)]?.[lang] ?? "";
  if (f.type === "date") {
    const date = new Date(`${value}T00:00:00Z`);
    if (Number.isNaN(date.getTime())) return "";
    return new Intl.DateTimeFormat(lang === "hi" ? "hi-IN" : "en-IN", { dateStyle: "long", timeZone: "UTC" }).format(date);
  }
  if (f.type === "time") {
    const [hour, minute] = value.split(":").map(Number);
    return `${hour % 12 || 12}:${String(minute).padStart(2, "0")} ${hour < 12 ? "AM" : "PM"}`;
  }
  return value;
}

/** The filled-in rows only: empty details are never printed. */
export function toPrint(data: Biodata, lang: Lang): PrintSection[] {
  return sections
    .map((section) => ({
      title: section.title[lang],
      rows: [
        ...section.fields.map((f): [string, string] => {
          const value = data.values[f.id]?.trim();
          return [f.label[lang], value ? printValue(f, value, lang) : ""];
        }),
        ...(data.custom[section.id] ?? []).map((row): [string, string] => [row.label.trim(), row.value.trim()]),
      ].filter(([label, value]) => label && value),
    }))
    .filter((section) => section.rows.length > 0);
}

export function sampleBiodata(lang: Lang): Biodata {
  return {
    values: Object.fromEntries(sections.flatMap((s) => s.fields.map((f) => [f.id, f.sample[lang]]))),
    custom: {},
  };
}
