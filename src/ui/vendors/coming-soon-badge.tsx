/** Small label over a card image, for categories that have no listings yet. */
const ComingSoonBadge: React.FC = () => (
  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-main-light px-2 py-0.5 text-[10px] font-medium text-main-darker shadow-sm md:bottom-2 md:text-xs">
    Coming Soon
  </span>
);

export default ComingSoonBadge;
