import { canvasToPdf } from "@/lib/canvas-pdf";

/**
 * One-page A4 PDF of a Kundli match, made in the browser. The page is drawn on
 * a canvas so that Hindi is shaped correctly, then placed in the PDF as an image.
 */
export type ReportPerson = { title: string; rows: [label: string, value: string][] };

export type ReportData = {
  title: string;
  madeOn: string;
  score: string;
  outOf: string;
  verdict: string;
  detail: string;
  people: ReportPerson[];
  gunaTitle: string;
  gunas: { name: string; about: string; score: string; status: string }[];
  notes: string[];
  footer: string;
  /** CSS font-family list to draw with. */
  fontFamily: string;
};

const WIDTH = 1240;
const HEIGHT = 1754;
const SCALE = 1.5;
const MARGIN = 80;
const RED = "#CB202D";
const PINK = "#FDE7E9";
const DARK = "#1F2937";
const GREY = "#4B5563";
const LINE = "#D1D5DB";

function wrap(ctx: CanvasRenderingContext2D, text: string, width: number): string[] {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(" ")) {
    const next = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(next).width > width) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  return line ? [...lines, line] : lines;
}

function draw(data: ReportData): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = WIDTH * SCALE;
  canvas.height = HEIGHT * SCALE;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas is not available");
  ctx.scale(SCALE, SCALE);
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  /** Draws wrapped text and returns the y position below it. */
  const text = (
    value: string,
    x: number,
    y: number,
    { size = 22, weight = 400, color = DARK, width = WIDTH - MARGIN * 2, align = "left" as CanvasTextAlign } = {}
  ) => {
    ctx.font = `${weight} ${size}px ${data.fontFamily}`;
    ctx.fillStyle = color;
    ctx.textAlign = align;
    const lines = wrap(ctx, value, width);
    lines.forEach((line, i) => ctx.fillText(line, x, y + size + i * size * 1.4));
    return y + lines.length * size * 1.4;
  };

  ctx.fillStyle = RED;
  ctx.fillRect(0, 0, WIDTH, 130);
  text("Weddinplanner.com", MARGIN, 26, { size: 26, weight: 600, color: "#FFFFFF" });
  text(data.title, MARGIN, 66, { size: 34, weight: 600, color: "#FFFFFF" });
  text(data.madeOn, WIDTH - MARGIN, 32, { size: 20, color: "#FFFFFF", align: "right" });

  // Score
  let y = 160;
  ctx.fillStyle = PINK;
  ctx.fillRect(MARGIN, y, WIDTH - MARGIN * 2, 170);
  text(data.score, MARGIN + 190, y + 26, { size: 68, weight: 600, color: RED, align: "center", width: 360 });
  text(data.outOf, MARGIN + 190, y + 114, { size: 20, color: GREY, align: "center", width: 360 });
  const below = text(data.verdict, MARGIN + 400, y + 28, { size: 30, weight: 600, width: 640 });
  text(data.detail, MARGIN + 400, below + 2, { size: 20, color: GREY, width: 640 });
  y += 200;

  // Groom and bride
  const column = (WIDTH - MARGIN * 2 - 40) / 2;
  const bottoms = data.people.map((person, i) => {
    const x = MARGIN + i * (column + 40);
    let at = text(person.title, x, y, { size: 26, weight: 600, color: RED, width: column }) + 6;
    for (const [label, value] of person.rows) {
      text(label, x, at, { size: 20, color: GREY, width: 170 });
      at = text(value, x + 180, at, { size: 20, width: column - 180 }) + 6;
    }
    return at;
  });
  y = Math.max(...bottoms) + 18;

  // The eight gunas
  y = text(data.gunaTitle, MARGIN, y, { size: 26, weight: 600, color: RED }) + 8;
  for (const guna of data.gunas) {
    ctx.fillStyle = LINE;
    ctx.fillRect(MARGIN, y, WIDTH - MARGIN * 2, 1);
    y += 8;
    text(guna.score, WIDTH - MARGIN, y, { size: 22, weight: 600, color: RED, align: "right" });
    text(guna.status, WIDTH - MARGIN, y + 30, { size: 17, color: GREY, align: "right" });
    const name = text(guna.name, MARGIN, y, { size: 22, weight: 600, width: 800 });
    y = Math.max(text(guna.about, MARGIN, name, { size: 18, color: GREY, width: 860 }), y + 56) + 8;
  }
  ctx.fillStyle = LINE;
  ctx.fillRect(MARGIN, y, WIDTH - MARGIN * 2, 1);
  y += 16;

  for (const note of data.notes) y = text(note, MARGIN, y, { size: 18, color: GREY }) + 8;
  text(data.footer, WIDTH / 2, HEIGHT - 60, { size: 20, weight: 600, color: RED, align: "center" });
  return canvas;
}

export async function createReportPdf(data: ReportData): Promise<File> {
  await document.fonts.ready;
  return canvasToPdf(draw(data), "kundli-matching-report.pdf");
}
