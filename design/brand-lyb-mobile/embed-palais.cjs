/* eslint-disable @typescript-eslint/no-require-imports -- Standalone design asset generator. */
const fs = require("node:fs/promises");
const path = require("node:path");
const sharp = require("sharp");

async function main() {
  const source = process.argv[2];
  if (!source) throw new Error("Usage: node embed-palais.cjs <product-photo>");
  const compact = await sharp(source)
    .trim({ background: "#00000000", threshold: 12 })
    .resize({ width: 650, height: 650, fit: "inside", withoutEnlargement: true })
    .flatten({ background: "#E9DBCA" })
    .jpeg({ quality: 87, mozjpeg: true })
    .toBuffer();
  const scenePath = path.join(__dirname, "code.js");
  const scene = await fs.readFile(scenePath, "utf8");
  const marker = /^function palaisPhoto\(\) \{ return "[A-Za-z0-9+/=]*"; \}$/m;
  if (!marker.test(scene)) throw new Error("Missing generated photo function in code.js");
  const embedded = `function palaisPhoto() { return "${compact.toString("base64")}"; }`;
  await fs.writeFile(scenePath, scene.replace(marker, () => embedded));
  console.log(`Embedded Palais PM JPEG (${compact.length} bytes).`);
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
