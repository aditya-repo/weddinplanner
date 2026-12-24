import { PAGE_HEIGHT, PAGE_WIDTH, type Background } from "./backgrounds";
import type { PrintSection } from "./content";

export type BiodataPage = {
  title: string;
  invocation: string;
  sections: PrintSection[];
  background: Background;
  /** The loaded picture, when the background is an image file. */
  backgroundImage?: CanvasImageSource | null;
  photo?: ImageBitmap | null;
  /** CSS font-family list to draw with. */
  fontFamily: string;
};

const LINE = 1.4;
const PHOTO = { width: 250, height: 320 };
/** Text shrinks in small steps until everything fits on the page. */
const SCALES = [1.2, 1.1, 1, 0.92, 0.84, 0.76, 0.68, 0.6];

const letters = (word: string) =>
  typeof Intl.Segmenter === "function" ? Array.from(new Intl.Segmenter().segment(word), (s) => s.segment) : Array.from(word);

function wrap(ctx: CanvasRenderingContext2D, text: string, width: number): string[] {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width <= width) {
      line = next;
      continue;
    }
    if (line) lines.push(line);
    line = "";
    // A single word wider than the column (an email, a link) is cut to fit.
    for (const letter of letters(word)) {
      if (line && ctx.measureText(line + letter).width > width) {
        lines.push(line);
        line = "";
      }
      line += letter;
    }
  }
  return line ? [...lines, line] : lines;
}

export function drawBackground(ctx: CanvasRenderingContext2D, background: Background, image?: CanvasImageSource | null) {
  ctx.save();
  if (background.paint) background.paint(ctx);
  else {
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, PAGE_WIDTH, PAGE_HEIGHT);
    if (image) ctx.drawImage(image, 0, 0, PAGE_WIDTH, PAGE_HEIGHT);
  }
  ctx.restore();
}

/** Lays out the text at one size. Only measures when `paint` is false. Returns the bottom of the text. */
function layout(ctx: CanvasRenderingContext2D, page: BiodataPage, scale: number, paint: boolean): number {
  const { ink, accent, margin } = page.background;
  const left = margin.x;
  const right = PAGE_WIDTH - margin.x;
  const text = (
    value: string,
    x: number,
    y: number,
    width: number,
    { size, weight = 400, color = ink, align = "left" as CanvasTextAlign }: { size: number; weight?: number; color?: string; align?: CanvasTextAlign }
  ) => {
    ctx.font = `${weight} ${size}px ${page.fontFamily}`;
    ctx.fillStyle = color;
    ctx.textAlign = align;
    const lines = wrap(ctx, value, width);
    if (paint) lines.forEach((line, i) => ctx.fillText(line, x, y + size * 1.05 + i * size * LINE));
    return y + lines.length * size * LINE;
  };

  let y = margin.top;
  const middle = PAGE_WIDTH / 2;
  if (page.invocation) y = text(page.invocation, middle, y, right - left, { size: 26 * scale, weight: 600, color: accent, align: "center" });
  y = text(page.title, middle, y, right - left, { size: 44 * scale, weight: 600, color: accent, align: "center" }) + 6;
  if (paint) {
    ctx.fillStyle = accent;
    ctx.fillRect(middle - 90, y, 180, 3);
  }
  y += 22 * scale;

  const photoBottom = page.photo ? y + PHOTO.height + 24 : 0;
  if (page.photo && paint) {
    const x = right - PHOTO.width;
    const { width, height } = page.photo;
    const crop = Math.min(width / PHOTO.width, height / PHOTO.height);
    const cropWidth = PHOTO.width * crop;
    const cropHeight = PHOTO.height * crop;
    // Tall photos are cropped more from the bottom, so that the face stays in.
    ctx.drawImage(page.photo, (width - cropWidth) / 2, (height - cropHeight) * 0.2, cropWidth, cropHeight, x, y, PHOTO.width, PHOTO.height);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 4;
    ctx.strokeRect(x, y, PHOTO.width, PHOTO.height);
  }

  const size = 25 * scale;
  const labelWidth = 290 * Math.max(scale, 0.8);
  for (const section of page.sections) {
    y = text(section.title, left, y, right - left - (y < photoBottom ? PHOTO.width + 30 : 0), { size: 29 * scale, weight: 600, color: accent }) + 4 * scale;
    for (const [label, value] of section.rows) {
      const edge = y < photoBottom ? right - PHOTO.width - 30 : right;
      const labelEnd = text(label, left, y, labelWidth - 24, { size, weight: 600 });
      text(":", left + labelWidth - 16, y, 20, { size });
      const valueEnd = text(value, left + labelWidth + 8, y, edge - left - labelWidth - 8, { size });
      y = Math.max(labelEnd, valueEnd) + 5 * scale;
    }
    y += 16 * scale;
  }
  return Math.max(y, photoBottom);
}

/** Draws the page and says whether everything fitted. The same drawing is used for the preview and the PDF. */
export function drawBiodata(canvas: HTMLCanvasElement, page: BiodataPage, resolution: number): boolean {
  canvas.width = PAGE_WIDTH * resolution;
  canvas.height = PAGE_HEIGHT * resolution;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas is not available");
  ctx.scale(resolution, resolution);
  ctx.imageSmoothingQuality = "high";
  drawBackground(ctx, page.background, page.backgroundImage);

  const bottom = PAGE_HEIGHT - page.background.margin.bottom - 30;
  const scale = SCALES.find((s) => layout(ctx, page, s, false) <= bottom);
  layout(ctx, page, scale ?? SCALES[SCALES.length - 1], true);

  ctx.font = `400 17px ${page.fontFamily}`;
  ctx.fillStyle = page.background.accent;
  ctx.textAlign = "center";
  ctx.fillText("weddinplanner.com", PAGE_WIDTH / 2, PAGE_HEIGHT - page.background.margin.bottom + 4);
  return scale !== undefined;
}
