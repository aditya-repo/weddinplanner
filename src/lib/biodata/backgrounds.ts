/**
 * Page backgrounds for the biodata maker.
 *
 * To add a ready-made picture:
 *  1. Save it in public/biodata/ as an A4 portrait .webp (2480 x 3508 px is ideal).
 *  2. Add a line to `backgrounds`, for example
 *     { id: "lotus", name: "Lotus", image: "/biodata/lotus.webp", ink: "#3B1D1D", accent: "#A8141F", margin: { x: 170, top: 190, bottom: 170 } }
 *
 * `margin` is the empty space kept for the design, on a page 1240 x 1754 units in size.
 */
export const PAGE_WIDTH = 1240;
export const PAGE_HEIGHT = 1754;

type Ctx = CanvasRenderingContext2D;

export type Background = {
  id: string;
  name: string;
  /** Text colour, and the colour for headings and lines. */
  ink: string;
  accent: string;
  margin: { x: number; top: number; bottom: number };
} & ({ image: string; paint?: never } | { paint: (ctx: Ctx) => void; image?: never });

const W = PAGE_WIDTH;
const H = PAGE_HEIGHT;

function fill(ctx: Ctx, color: string) {
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, W, H);
}

function frame(ctx: Ctx, inset: number, width: number, color: string) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.strokeRect(inset, inset, W - inset * 2, H - inset * 2);
}

function dot(ctx: Ctx, x: number, y: number, r: number, color: string) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

/** Runs `draw` in all four corners, mirrored so that it always points inwards. */
function corners(ctx: Ctx, draw: () => void) {
  for (const [x, y, sx, sy] of [[0, 0, 1, 1], [W, 0, -1, 1], [0, H, 1, -1], [W, H, -1, -1]]) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(sx, sy);
    draw();
    ctx.restore();
  }
}

/** A ring of pointed petals around the current origin. */
function petals(ctx: Ctx, count: number, inner: number, outer: number, width: number, color: string, outline?: string) {
  for (let i = 0; i < count; i++) {
    ctx.save();
    ctx.rotate((i / count) * Math.PI * 2);
    ctx.beginPath();
    ctx.moveTo(inner, 0);
    ctx.quadraticCurveTo((inner + outer) / 2, width, outer, 0);
    ctx.quadraticCurveTo((inner + outer) / 2, -width, inner, 0);
    ctx.fillStyle = color;
    ctx.fill();
    if (outline) {
      ctx.strokeStyle = outline;
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    ctx.restore();
  }
}

function mandala(ctx: Ctx, size: number, colors: [string, string, string]) {
  petals(ctx, 32, size * 0.72, size, size * 0.1, colors[0]);
  petals(ctx, 24, size * 0.45, size * 0.76, size * 0.11, colors[1], colors[2]);
  petals(ctx, 16, size * 0.14, size * 0.5, size * 0.12, colors[2]);
  dot(ctx, 0, 0, size * 0.13, colors[0]);
}

function marigold(ctx: Ctx, x: number, y: number, r: number, color: string, dark: string) {
  ctx.save();
  ctx.translate(x, y);
  petals(ctx, 12, 0, r, r * 0.5, color);
  petals(ctx, 9, 0, r * 0.65, r * 0.4, dark);
  dot(ctx, 0, 0, r * 0.2, color);
  ctx.restore();
}

export const backgrounds: Background[] = [
  {
    id: "classic",
    name: "Classic Red",
    ink: "#3B1D1D",
    accent: "#A8141F",
    margin: { x: 150, top: 130, bottom: 130 },
    paint(ctx) {
      fill(ctx, "#FFFBF3");
      frame(ctx, 40, 10, "#A8141F");
      frame(ctx, 58, 3, "#C9A24B");
      corners(ctx, () => {
        ctx.translate(40, 40);
        ctx.beginPath();
        ctx.rect(5, 5, 140, 140);
        ctx.clip();
        mandala(ctx, 130, ["#C9A24B", "#A8141F", "#E8CB86"]);
      });
    },
  },
  {
    id: "marigold",
    name: "Marigold",
    ink: "#3D2A12",
    accent: "#B4430E",
    margin: { x: 130, top: 215, bottom: 110 },
    paint(ctx) {
      fill(ctx, "#FFF9EC");
      frame(ctx, 34, 4, "#E08A1E");
      // Three garlands hanging from the top edge, with a string at each join.
      for (let swag = 0; swag < 3; swag++) {
        for (let i = 0; i <= 14; i++) {
          const t = i / 14;
          const x = (swag + t) * (W / 3);
          marigold(ctx, x, 26 + Math.sin(t * Math.PI) * 110, 27, i % 2 ? "#F28C1B" : "#F7B32B", i % 2 ? "#D96B0B" : "#E8920F");
        }
      }
      for (let i = 0; i <= 3; i++) {
        for (let n = 0; n < 5; n++) marigold(ctx, i * (W / 3), 40 + n * 40, 22, n % 2 ? "#F7B32B" : "#F28C1B", "#D96B0B");
      }
    },
  },
  {
    id: "royal",
    name: "Royal Maroon",
    ink: "#FFF3DC",
    accent: "#F0C970",
    margin: { x: 150, top: 130, bottom: 130 },
    paint(ctx) {
      fill(ctx, "#5A0F1C");
      ctx.globalAlpha = 0.35;
      corners(ctx, () => mandala(ctx, 330, ["#7C1B2B", "#8C2536", "#6B1424"]));
      ctx.globalAlpha = 1;
      frame(ctx, 42, 4, "#D9AE55");
      frame(ctx, 56, 2, "#D9AE55");
      corners(ctx, () => {
        ctx.translate(49, 49);
        petals(ctx, 8, 0, 34, 13, "#F0C970");
        dot(ctx, 0, 0, 7, "#5A0F1C");
      });
    },
  },
  {
    id: "lotus",
    name: "Lotus Pink",
    ink: "#4A2333",
    accent: "#B23A6B",
    margin: { x: 140, top: 120, bottom: 180 },
    paint(ctx) {
      fill(ctx, "#FFF5F7");
      frame(ctx, 36, 3, "#E7A3BC");
      // A row of lotus flowers standing on the bottom edge.
      for (let i = 0; i < 7; i++) {
        const big = i % 2 === 0;
        ctx.save();
        ctx.translate((i + 0.5) * (W / 7), H - 38);
        ctx.scale(big ? 1 : 0.75, big ? 1 : 0.75);
        for (const [angles, length, color] of [
          [[-75, -50, -25, 25, 50, 75], 105, "#F4B6CB"],
          [[-40, -15, 15, 40], 98, "#E985AA"],
          [[0], 92, "#D9608F"],
        ] as [number[], number, string][]) {
          for (const angle of angles) {
            ctx.save();
            ctx.rotate(((angle - 90) * Math.PI) / 180);
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.quadraticCurveTo(length / 2, 32, length, 0);
            ctx.quadraticCurveTo(length / 2, -32, 0, 0);
            ctx.fillStyle = color;
            ctx.fill();
            ctx.strokeStyle = "#FFF5F7";
            ctx.lineWidth = 2;
            ctx.stroke();
            ctx.restore();
          }
        }
        ctx.restore();
      }
    },
  },
  {
    id: "peacock",
    name: "Peacock Teal",
    ink: "#12343B",
    accent: "#0F6B6B",
    margin: { x: 150, top: 150, bottom: 150 },
    paint(ctx) {
      fill(ctx, "#F3FBF9");
      corners(ctx, () => mandala(ctx, 210, ["#0F6B6B", "#2B9C93", "#D8B04C"]));
      frame(ctx, 30, 6, "#0F6B6B");
      frame(ctx, 44, 2, "#D8B04C");
    },
  },
  {
    id: "simple",
    name: "Simple White",
    ink: "#1F2937",
    accent: "#374151",
    margin: { x: 120, top: 100, bottom: 100 },
    paint(ctx) {
      fill(ctx, "#FFFFFF");
      frame(ctx, 50, 2, "#9CA3AF");
    },
  },
];
