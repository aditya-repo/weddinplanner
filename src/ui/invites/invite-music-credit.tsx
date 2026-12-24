import type { IInviteMusicCredit } from "@/models/InviteTemplate";

/** The licence of the sample's music requires this credit on every page that plays it. */
export default function InviteMusicCredit({ credit }: { credit?: IInviteMusicCredit }) {
  if (!credit?.title) return null;
  return (
    <p className="mt-6 text-sm text-gray-600">
      Music in the sample:{" "}
      {credit.sourceUrl ? (
        <a href={credit.sourceUrl} rel="noopener" target="_blank" className="underline">
          {credit.title}
        </a>
      ) : (
        credit.title
      )}{" "}
      by {credit.artist}, licensed under{" "}
      <a href={credit.licenseUrl} rel="license noopener" target="_blank" className="underline">
        {credit.license}
      </a>
      . Edited: trimmed to the video length with a fade-out.
    </p>
  );
}
