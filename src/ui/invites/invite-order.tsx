import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { inviteWhatsappHref } from "@/lib/invite-offer-config";
import { liveHref } from "@/lib/site-routes";

type Props = { title: string; templateId: string; language?: string; url: string };

/** The two ways to order. Login goes to its coming-soon page until /login is in LIVE_PATHS. */
export default function InviteOrder({ title, templateId, language, url }: Props) {
  const whatsapp = inviteWhatsappHref(
    `Hello, I want to order this e-invite: ${title} (${templateId})${language ? ` in ${language}` : ""}. ${url}`
  );
  const button = "inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded px-4 py-3 text-center font-semibold transition";
  return (
    <div lang="en" className="mt-4 flex max-w-sm gap-3">
      {whatsapp && (
        <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={`${button} bg-main-dark text-white hover:bg-main-darker`}>
          <FontAwesomeIcon icon={faWhatsapp} className="h-5 w-5" />
          WhatsApp
        </a>
      )}
      <Link href={liveHref("/login")} rel="nofollow" prefetch={false} className={`${button} border border-main-dark text-main-dark hover:bg-main-light`}>
        Login to order
      </Link>
    </div>
  );
}
