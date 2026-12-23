type Props = { title: string; open?: boolean; children: React.ReactNode };

/** Collapsible section. Closed content is still in the server HTML. */
export default function InviteSection({ title, open = false, children }: Props) {
  return (
    <details open={open} className="group border-b border-gray-200">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
        <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          className="h-5 w-5 shrink-0 text-main-dark transition-transform group-open:rotate-180 motion-reduce:transition-none"
        >
          <path d="M5 7.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </summary>
      <div className="pb-5">{children}</div>
    </details>
  );
}
