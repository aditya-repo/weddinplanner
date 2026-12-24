import { preload } from "react-dom";
import { inviteClock } from "@/lib/invite-links";
import type { InviteVersionLink } from "@/lib/invite-versions";
import InviteLanguages from "./invite-languages";
import InviteVideo from "./invite-video";

type Props = {
  title: string;
  media: { previewVideoUrl: string; thumbnailUrl: string; width: number; height: number; durationSeconds: number };
  versions: InviteVersionLink[];
  /** Language of the page being shown, when it is one of the versions. */
  current?: string;
};

/**
 * The sample video with its languages. Stays in view while the details scroll;
 * on phones it scrolls away so the text has room.
 */
export default function InvitePreview({ title, media, versions, current }: Props) {
  // The poster is the largest thing on screen: serve a resized copy and fetch it first.
  const poster = `/_next/image?url=${encodeURIComponent(media.thumbnailUrl)}&w=750&q=70`;
  preload(poster, { as: "image", fetchPriority: "high" });
  const languages = versions.length > 1;

  return (
    <div className="min-w-0 self-start md:sticky md:top-4">
      <div className={languages ? "lg:flex lg:gap-4" : ""}>
        <div className="mx-auto w-full max-w-[min(360px,calc((100svh-7rem)*9/16))] lg:mx-0">
          <InviteVideo
            // A new video needs a new player when moving between languages.
            key={media.previewVideoUrl}
            src={media.previewVideoUrl}
            poster={poster}
            width={media.width}
            height={media.height}
            label={`${title} sample video, ${inviteClock(media.durationSeconds)}`}
          />
        </div>
        {languages && (
          <div className="mt-4 lg:relative lg:mt-0 lg:w-[72px] lg:shrink-0">
            <p lang="en" className="mb-2 text-sm font-semibold text-gray-800 lg:sr-only">
              See this design in {versions.length} languages
            </p>
            <div className="lg:absolute lg:inset-0">
              <InviteLanguages
                current={current}
                cards={versions.map((v) => ({ language: v.language, path: v.path, thumbnailUrl: v.media.thumbnailUrl }))}
              />
            </div>
          </div>
        )}
      </div>
      <p lang="en" className="mt-3 text-xs text-gray-500">
        Watermarked sample. The names, dates and venue shown are fictional.
      </p>
    </div>
  );
}
