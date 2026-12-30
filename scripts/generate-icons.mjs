// Chalayen: node scripts/generate-icons.mjs
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const SOURCE = "public/logo/light.png";
const BG = "#0B0B0B";

await mkdir("public/icons", { recursive: true });

async function icon(name, size, ratio) {
  const inner = Math.round(size * ratio);
  const logo = await sharp(SOURCE)
    .resize(inner, inner, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: BG } })
    .composite([{ input: logo }])
    .png()
    .toFile(`public/icons/${name}`);
}

await icon("icon-192.png", 192, 0.8);
await icon("icon-512.png", 512, 0.8);
await icon("icon-maskable-512.png", 512, 0.6);
await icon("apple-touch-icon.png", 180, 0.75);
console.log("Icons ban gaye: public/icons/");
