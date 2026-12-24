"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFilePdf, faImage, faShareNodes } from "@fortawesome/free-solid-svg-icons";
import { backgrounds } from "@/lib/biodata/backgrounds";
import { invocations, sampleBiodata, toPrint, type Biodata, type Lang, type Text } from "@/lib/biodata/content";
import { drawBiodata, type BiodataPage } from "@/lib/biodata/draw";
import { canSharePdf, canvasToJpeg, canvasToPdf, downloadFile } from "@/lib/canvas-pdf";
import LanguageToggle from "@/ui/kundli/language-toggle";
import { openShareMenu, OUTLINE_BUTTON, PRIMARY_BUTTON } from "@/ui/kundli/share-button";
import BackgroundPicker from "./background-picker";
import BiodataForm from "./biodata-form";
import { biodataFonts } from "./fonts";

const COPY = {
  title: { en: "Biodata", hi: "बायोडाटा" },
  language: { en: "Language", hi: "भाषा" },
  languageHelp: {
    en: "This changes the headings. Type your own details in the language you want.",
    hi: "इससे शीर्षक बदलते हैं। अपना विवरण अपनी पसंद की भाषा में लिखें।",
  },
  background: { en: "Background", hi: "बैकग्राउंड" },
  font: { en: "Font", hi: "फ़ॉन्ट" },
  sample: { en: "This is a sample. Start typing to see your own biodata.", hi: "यह एक नमूना है। अपना बायोडाटा देखने के लिए लिखना शुरू करें।" },
  preview: { en: "Biodata preview", hi: "बायोडाटा प्रीव्यू" },
  tooLong: {
    en: "There is too much text for one page. Please shorten or remove a few details.",
    hi: "एक पेज के लिए विवरण ज़्यादा है। कृपया कुछ विवरण छोटा करें या हटाएँ।",
  },
  needName: { en: "Enter the full name to download.", hi: "डाउनलोड करने के लिए पूरा नाम लिखें।" },
  pdf: { en: "Download PDF", hi: "PDF डाउनलोड करें" },
  image: { en: "Download image", hi: "इमेज डाउनलोड करें" },
  share: { en: "Share PDF", hi: "PDF साझा करें" },
  failed: { en: "The file could not be made. Please try again.", hi: "फ़ाइल नहीं बन सकी। कृपया फिर से कोशिश करें।" },
  backgroundFailed: { en: "This background could not be loaded. Please choose another.", hi: "यह बैकग्राउंड लोड नहीं हुआ। कृपया दूसरा चुनें।" },
  clear: { en: "Clear all details", hi: "सारा विवरण हटाएँ" },
  clearConfirm: { en: "Clear all the details you have entered?", hi: "क्या भरा हुआ सारा विवरण हटा दें?" },
} satisfies Record<string, Text>;

const EMPTY: Biodata = { values: {}, custom: {} };
/** Kept for this browser tab only, so a refresh does not lose the form. */
const STORAGE_KEY = "biodata-draft";

type Draft = { data: Biodata; lang: Lang; font: string; background: string; invocation: string };

function readDraft(): Partial<Draft> {
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "{}");
  } catch {
    return {};
  }
}

function loadImage(src: string): Promise<HTMLImageElement> {
  const image = new Image();
  image.crossOrigin = "anonymous";
  image.src = src;
  return image.decode().then(() => image);
}

/** Canvas does not wait for web fonts, so both scripts are loaded first. */
const loadFont = (family: string) =>
  Promise.all([400, 600].map((weight) => document.fonts.load(`${weight} 24px ${family}`, "Aa अआ")));

export default function BiodataMaker() {
  const [data, setData] = useState<Biodata>(EMPTY);
  const [lang, setLang] = useState<Lang>("en");
  const [font, setFont] = useState(biodataFonts[0].id);
  const [backgroundId, setBackgroundId] = useState(backgrounds[0].id);
  const [invocation, setInvocation] = useState(invocations[0].id);
  const [photo, setPhoto] = useState<ImageBitmap | null>(null);
  const [photoFailed, setPhotoFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const [fits, setFits] = useState(true);
  const [backgroundFailed, setBackgroundFailed] = useState(false);
  const [file, setFile] = useState<"idle" | "busy" | "failed">("idle");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const t = (text: Text) => text[lang];

  useEffect(() => {
    const draft = readDraft();
    if (draft.data?.values && draft.data.custom) setData(draft.data);
    if (draft.lang === "en" || draft.lang === "hi") setLang(draft.lang);
    if (biodataFonts.some((f) => f.id === draft.font)) setFont(draft.font!);
    if (backgrounds.some((b) => b.id === draft.background)) setBackgroundId(draft.background!);
    if (typeof draft.invocation === "string") setInvocation(draft.invocation);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      const draft: Draft = { data, lang, font, background: backgroundId, invocation };
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
    } catch {
      // Storage can be switched off. The tool still works without it.
    }
  }, [ready, data, lang, font, backgroundId, invocation]);

  const ownDetails = useMemo(() => toPrint(data, lang), [data, lang]);
  const isSample = ownDetails.length === 0;
  const hasName = Boolean(data.values.name?.trim());

  const page = useMemo<BiodataPage>(
    () => ({
      title: COPY.title[lang],
      invocation: invocations.find((i) => i.id === invocation)?.text[lang] ?? "",
      sections: isSample ? toPrint(sampleBiodata(lang), lang) : ownDetails,
      background: backgrounds.find((b) => b.id === backgroundId) ?? backgrounds[0],
      photo,
      fontFamily: (biodataFonts.find((f) => f.id === font) ?? biodataFonts[0]).family,
    }),
    [lang, invocation, isSample, ownDetails, backgroundId, photo, font]
  );

  async function render(canvas: HTMLCanvasElement, resolution: number, isCurrent = () => true) {
    const [backgroundImage] = await Promise.all([
      page.background.image ? loadImage(page.background.image) : null,
      loadFont(page.fontFamily),
    ]);
    return isCurrent() ? drawBiodata(canvas, { ...page, backgroundImage }, resolution) : true;
  }

  useEffect(() => {
    if (!ready || !canvasRef.current) return;
    let current = true;
    render(canvasRef.current, 1, () => current).then(
      (fitted) => {
        if (!current) return;
        setFits(fitted);
        setBackgroundFailed(false);
      },
      () => current && setBackgroundFailed(true)
    );
    return () => {
      current = false;
    };
    // `render` only reads `page`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, page]);

  async function choosePhoto(chosen: File | null) {
    setPhotoFailed(false);
    if (!chosen) return setPhoto(null);
    try {
      setPhoto(await createImageBitmap(chosen));
    } catch {
      setPhotoFailed(true);
    }
  }

  async function withFile(kind: "pdf" | "image", onReady: (made: File) => void | Promise<void>) {
    setFile("busy");
    try {
      const canvas = document.createElement("canvas");
      await render(canvas, 2);
      await onReady(
        kind === "pdf"
          ? await canvasToPdf(canvas, "marriage-biodata.pdf")
          : new File([await canvasToJpeg(canvas, 0.92)], "marriage-biodata.jpg", { type: "image/jpeg" })
      );
      setFile("idle");
    } catch {
      setFile("failed");
    }
  }

  const blocked = !hasName || !fits || backgroundFailed || file === "busy";
  const label = "text-sm font-semibold text-gray-800";

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_400px]">
      <div className="min-w-0">
        <div className="mb-6 rounded-lg border border-gray-200 bg-white p-4">
          <div className="flex items-center justify-between gap-4">
            <span className={label}>{t(COPY.language)}</span>
            <LanguageToggle lang={lang} onChange={setLang} />
          </div>
          <p className="mt-2 text-sm text-gray-600">{t(COPY.languageHelp)}</p>
        </div>
        <BiodataForm
          lang={lang}
          data={data}
          invocation={invocation}
          photo={photoFailed ? "failed" : photo ? "added" : "none"}
          onChange={setData}
          onInvocation={setInvocation}
          onPhoto={choosePhoto}
        />
        <button
          type="button"
          onClick={() => {
            if (!window.confirm(t(COPY.clearConfirm))) return;
            setData(EMPTY);
            setPhoto(null);
          }}
          className="mt-4 text-sm text-gray-600 underline"
        >
          {t(COPY.clear)}
        </button>
      </div>

      <section aria-label={t(COPY.preview)} className="min-w-0 rounded-lg border border-gray-200 bg-white p-4 lg:sticky lg:top-4 lg:max-h-[calc(100vh-2rem)] lg:overflow-y-auto">
        <p className={`${label} mb-2`}>{t(COPY.background)}</p>
        <BackgroundPicker value={backgroundId} onChange={setBackgroundId} />

        <div className="mt-2 flex items-center gap-3">
          <label htmlFor="bio-font" className={label}>{t(COPY.font)}</label>
          <select id="bio-font" value={font} onChange={(e) => setFont(e.target.value)} className="min-w-0 flex-1 rounded-md border border-gray-300 bg-white px-3 py-2 text-base text-gray-800">
            {biodataFonts.map((f) => <option key={f.id} value={f.id}>{f.name}</option>)}
          </select>
        </div>

        {isSample && <p className="mt-3 rounded-md bg-main-light px-3 py-2 text-sm text-gray-800">{t(COPY.sample)}</p>}
        <canvas
          ref={canvasRef}
          width={1240}
          height={1754}
          role="img"
          aria-label={t(COPY.preview)}
          className="mx-auto mt-3 block h-auto w-full max-w-[420px] border border-gray-200 shadow-md lg:max-w-[310px]"
        />

        <div aria-live="polite" className="mt-3 text-sm text-main-dark">
          {!fits && <p>{t(COPY.tooLong)}</p>}
          {backgroundFailed && <p>{t(COPY.backgroundFailed)}</p>}
          {file === "failed" && <p>{t(COPY.failed)}</p>}
          {!hasName && <p className="text-gray-600">{t(COPY.needName)}</p>}
        </div>

        <div className="mt-3 grid gap-2">
          <button type="button" disabled={blocked} onClick={() => withFile("pdf", downloadFile)} className={PRIMARY_BUTTON}>
            <FontAwesomeIcon icon={faFilePdf} className="h-5 w-5" />
            {t(COPY.pdf)}
          </button>
          <button type="button" disabled={blocked} onClick={() => withFile("image", downloadFile)} className={OUTLINE_BUTTON}>
            <FontAwesomeIcon icon={faImage} className="h-5 w-5" />
            {t(COPY.image)}
          </button>
          {ready && canSharePdf() && (
            <button
              type="button"
              disabled={blocked}
              onClick={() => withFile("pdf", (made) => openShareMenu({ files: [made], title: t(COPY.title) }))}
              className={OUTLINE_BUTTON}
            >
              <FontAwesomeIcon icon={faShareNodes} className="h-5 w-5" />
              {t(COPY.share)}
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
