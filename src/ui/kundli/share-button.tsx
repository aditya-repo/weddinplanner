"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { faShareNodes } from "@fortawesome/free-solid-svg-icons";

export const PRIMARY_BUTTON =
  "inline-flex items-center justify-center gap-2 rounded-md bg-main-dark px-5 py-3 font-semibold text-white hover:bg-main-darker disabled:opacity-70";
export const OUTLINE_BUTTON =
  "inline-flex items-center justify-center gap-2 rounded-md border border-main-dark px-5 py-3 font-semibold text-main-dark hover:bg-main-light disabled:opacity-70";

/** Opens the device's share menu. Closing the menu is not an error. */
export async function openShareMenu(data: ShareData) {
  try {
    await navigator.share(data);
  } catch (error) {
    if (!(error instanceof DOMException && error.name === "AbortError")) throw error;
  }
}

type Props = { text: string; url: string; label: string; whatsappLabel: string };

/** The phone's own share menu, or a WhatsApp link where the browser has no share menu. */
export default function ShareButton({ text, url, label, whatsappLabel }: Props) {
  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`;

  // Only drawn after a result is shown, so `navigator` is always there.
  if (typeof navigator.share !== "function") {
    return (
      <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={PRIMARY_BUTTON}>
        <FontAwesomeIcon icon={faWhatsapp} className="h-5 w-5" />
        {whatsappLabel}
      </a>
    );
  }
  return (
    <button
      type="button"
      onClick={() => openShareMenu({ text, url }).catch(() => window.open(whatsappHref, "_blank", "noopener"))}
      className={PRIMARY_BUTTON}
    >
      <FontAwesomeIcon icon={faShareNodes} className="h-5 w-5" />
      {label}
    </button>
  );
}
