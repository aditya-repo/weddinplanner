type Props = {
  author: string;
  publishedAt: string;
  readingTimeMinutes: number;
};

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

function formatDate(isoDate: string): string {
  const match = isoDate.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!match) return isoDate;
  const year = match[1];
  const month = MONTHS[Number(match[2]) - 1];
  const day = Number(match[3]);
  return `${day} ${month} ${year}`;
}

export default function ArticleMetaBar({
  author,
  publishedAt,
  readingTimeMinutes,
}: Props) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-500">
      <span>
        Written by <span className="font-medium text-gray-700">{author}</span>
      </span>
      <span aria-hidden="true">•</span>
      <time dateTime={publishedAt}>{formatDate(publishedAt)}</time>
      <span aria-hidden="true">•</span>
      <span>{readingTimeMinutes} min read</span>
    </div>
  );
}
