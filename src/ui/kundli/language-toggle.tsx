import type { Lang } from "@/lib/kundli/gunas";

export default function LanguageToggle({ lang, onChange }: { lang: Lang; onChange: (lang: Lang) => void }) {
  return (
    <div role="group" aria-label="Result language" className="flex shrink-0 overflow-hidden rounded-md border border-main-dark text-sm">
      {(["en", "hi"] as const).map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          aria-pressed={lang === l}
          onClick={() => onChange(l)}
          className={`px-3 py-1.5 ${lang === l ? "bg-main-dark text-white" : "bg-white text-main-dark"}`}
        >
          {l === "en" ? "English" : "हिन्दी"}
        </button>
      ))}
    </div>
  );
}
