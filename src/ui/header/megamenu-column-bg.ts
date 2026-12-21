/** Alternating megamenu column backgrounds (even = soft ivory, odd = white). */
export function megamenuColumnBg(index: number) {
  return index % 2 === 0 ? "bg-[#FFF5F6]" : "bg-white";
}
