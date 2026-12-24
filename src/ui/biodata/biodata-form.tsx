"use client";

import { invocations, sections, type Biodata, type CustomRow, type Field, type Lang, type Text } from "@/lib/biodata/content";

const INPUT =
  "mt-1 block w-full min-w-0 rounded-md border border-gray-300 bg-white px-3 py-2.5 text-base text-gray-800 focus:border-main-dark focus:outline-none focus:ring-1 focus:ring-main-dark";

const COPY = {
  invocation: { en: "Line at the top", hi: "सबसे ऊपर की पंक्ति" },
  none: { en: "None", hi: "कोई नहीं" },
  choose: { en: "Choose", hi: "चुनें" },
  add: { en: "+ Add another detail", hi: "+ और विवरण जोड़ें" },
  heading: { en: "Heading", hi: "शीर्षक" },
  detail: { en: "Detail", hi: "विवरण" },
  remove: { en: "Remove", hi: "हटाएँ" },
  photo: { en: "Photo (optional)", hi: "फ़ोटो (वैकल्पिक)" },
  removePhoto: { en: "Remove photo", hi: "फ़ोटो हटाएँ" },
  photoError: { en: "This photo could not be opened. Please try a JPG or PNG.", hi: "यह फ़ोटो नहीं खुल सकी। कृपया JPG या PNG चुनें।" },
} satisfies Record<string, Text>;

type Props = {
  lang: Lang;
  data: Biodata;
  invocation: string;
  photo: "none" | "added" | "failed";
  onChange: (data: Biodata) => void;
  onInvocation: (id: string) => void;
  onPhoto: (file: File | null) => void;
};

export default function BiodataForm({ lang, data, invocation, photo, onChange, onInvocation, onPhoto }: Props) {
  const t = (text: Text) => text[lang];
  const setValue = (id: string, value: string) => onChange({ ...data, values: { ...data.values, [id]: value } });
  const setCustom = (section: string, rows: CustomRow[]) => onChange({ ...data, custom: { ...data.custom, [section]: rows } });

  const input = (f: Field) => {
    const props = { id: `bio-${f.id}`, value: data.values[f.id] ?? "", className: INPUT };
    if (f.options) {
      return (
        <select {...props} onChange={(e) => setValue(f.id, e.target.value)}>
          <option value="">{t(COPY.choose)}</option>
          {f.options.map((option, i) => (
            <option key={option.en} value={i}>{t(option)}</option>
          ))}
        </select>
      );
    }
    return <input {...props} type={f.type ?? "text"} maxLength={160} autoComplete="off" onChange={(e) => setValue(f.id, e.target.value)} />;
  };

  return (
    <form lang={lang} onSubmit={(e) => e.preventDefault()} className="space-y-6">
      {sections.map((section, index) => {
        const custom = data.custom[section.id] ?? [];
        const update = (i: number, change: Partial<CustomRow>) =>
          setCustom(section.id, custom.map((row, n) => (n === i ? { ...row, ...change } : row)));
        return (
          <fieldset key={section.id} className="min-w-0 rounded-lg border border-gray-200 bg-white p-4">
            <legend className="float-left mb-3 w-full text-lg font-semibold text-main-dark">{t(section.title)}</legend>
            <div className="clear-both grid gap-4 sm:grid-cols-2">
              {index === 0 && (
                <>
                  <div>
                    <label htmlFor="bio-invocation" className="text-sm text-gray-700">{t(COPY.invocation)}</label>
                    <select id="bio-invocation" value={invocation} onChange={(e) => onInvocation(e.target.value)} className={INPUT}>
                      <option value="">{t(COPY.none)}</option>
                      {invocations.map((i) => <option key={i.id} value={i.id}>{t(i.text)}</option>)}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="bio-photo" className="text-sm text-gray-700">{t(COPY.photo)}</label>
                    <input
                      id="bio-photo"
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        onPhoto(e.target.files?.[0] ?? null);
                        e.target.value = "";
                      }}
                      className="mt-1 block w-full min-w-0 text-sm text-gray-600 file:mr-3 file:rounded-md file:border-0 file:bg-main-light file:px-3 file:py-2.5 file:font-semibold file:text-main-dark"
                    />
                    {photo === "added" && (
                      <button type="button" onClick={() => onPhoto(null)} className="mt-1 text-sm text-main-dark underline">
                        {t(COPY.removePhoto)}
                      </button>
                    )}
                    {photo === "failed" && <p role="alert" className="mt-1 text-sm text-main-dark">{t(COPY.photoError)}</p>}
                  </div>
                </>
              )}
              {section.fields.map((f) => (
                <div key={f.id}>
                  <label htmlFor={`bio-${f.id}`} className="text-sm text-gray-700">{t(f.label)}</label>
                  {input(f)}
                </div>
              ))}
            </div>
            {custom.map((row, i) => (
              <div key={i} className="mt-4 grid grid-cols-2 gap-3">
                <input aria-label={t(COPY.heading)} placeholder={t(COPY.heading)} maxLength={40} value={row.label} onChange={(e) => update(i, { label: e.target.value })} className={INPUT} />
                <input aria-label={t(COPY.detail)} placeholder={t(COPY.detail)} maxLength={160} value={row.value} onChange={(e) => update(i, { value: e.target.value })} className={INPUT} />
                <button type="button" onClick={() => setCustom(section.id, custom.filter((_, n) => n !== i))} className="justify-self-start text-sm text-main-dark underline">
                  {t(COPY.remove)}
                </button>
              </div>
            ))}
            <button type="button" onClick={() => setCustom(section.id, [...custom, { label: "", value: "" }])} className="mt-4 text-sm font-semibold text-main-dark hover:underline">
              {t(COPY.add)}
            </button>
          </fieldset>
        );
      })}
    </form>
  );
}
