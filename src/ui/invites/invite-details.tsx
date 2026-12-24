import { inviteLanguageName } from "@/lib/invite-links";
import { inviteWhatsappHref } from "@/lib/invite-offer-config";
import type { InviteTemplateData } from "@/lib/invites";
import InviteSection from "@/ui/invites/invite-section";

const ORDER_EMAIL = "support@weddinplanner.com";

/** Format, length and theme of a design, and what a buyer can change. In English. */
export function InviteFacts({ t }: { t: InviteTemplateData }) {
  const d = t.delivery;
  const included: [string, string][] = [
    ...(d?.format && d.resolution && d.aspectRatio
      ? [["Format", `${d.format}, ${d.resolution.replace("x", " × ")} (${d.aspectRatio} vertical)`] as [string, string]]
      : []),
    ["Length", `${Math.round(t.defaultMedia.durationSeconds)} seconds`],
    [
      t.sampleLanguages.length > 1 ? "Sample languages" : "Sample language",
      t.sampleLanguages.map(inviteLanguageName).join(", "),
    ],
    ...(t.theme ? [["Theme", t.theme] as [string, string]] : []),
    ...(t.colors?.length ? [["Colours", t.colors.join(", ")] as [string, string]] : []),
    ...(d?.turnaroundHours ? [["Ready in", `${d.turnaroundHours} hours`] as [string, string]] : []),
    ...(d?.revisions ? [["Revisions", String(d.revisions)] as [string, string]] : []),
    ["Template ID", t.templateId],
  ];
  return (
    <>
      {t.availability === "InStock" && (
        <p className="mt-2 text-sm text-gray-600">Available to order. Sent digitally, ready to share on WhatsApp.</p>
      )}

      <h2 className="mb-2 mt-8 text-lg font-semibold text-gray-800">What is included</h2>
      <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5 text-sm">
        {included.map(([label, value]) => (
          <div key={label} className="contents">
            <dt className="text-gray-500">{label}</dt>
            <dd className="text-gray-800 first-letter:uppercase">{value}</dd>
          </div>
        ))}
      </dl>

      {!!t.customisableFields?.length && (
        <>
          <h2 className="mb-2 mt-8 text-lg font-semibold text-gray-800">What you can change</h2>
          <ul className="flex flex-wrap gap-2 text-sm">
            {t.customisableFields.map((field) => (
              <li key={field} className="rounded-full bg-main-light px-3 py-1 text-gray-800">
                {field}
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}

export function InviteHowToOrder({ t }: { t: InviteTemplateData }) {
  const href = `mailto:${ORDER_EMAIL}?subject=${encodeURIComponent(`E-invite order: ${t.title} (${t.templateId})`)}`;
  return (
    <InviteSection title="How to order">
      <ol className="list-decimal space-y-2 pl-5 text-gray-700">
        <li>
          {inviteWhatsappHref("") ? "Press the WhatsApp button, or email" : "Email"}{" "}
          <a href={href} className="text-main-dark underline">
            {ORDER_EMAIL}
          </a>{" "}
          with the template ID {t.templateId}.
        </li>
        <li>Send the details for your invitation: {t.customisableFields?.join(", ").toLowerCase()}.</li>
        <li>After payment, your finished video without the watermark is sent through a private link that expires.</li>
      </ol>
    </InviteSection>
  );
}
