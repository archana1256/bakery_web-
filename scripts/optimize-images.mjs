import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const IMAGE_DIR = path.join(ROOT, "public", "images");

let originalSize = 0;
let optimizedSize = 0;
let converted = 0;
let failed = 0;

async function optimizeDirectory(directory) {
  const entries = await fs.readdir(directory, {
    withFileTypes: true,
  });

  for (const entry of entries) {
    const filePath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      await optimizeDirectory(filePath);
      continue;
    }

    const extension = path.extname(entry.name).toLowerCase();

    if (![".png", ".jpg", ".jpeg"].includes(extension)) {
      continue;
    }

    const outputPath = filePath.replace(
      /\.(png|jpe?g)$/i,
      ".webp"
    );

    try {
      const before = (await fs.stat(filePath)).size;

      await sharp(filePath)
        .webp({
          quality: 88,
          alphaQuality: 100,
          effort: 6,
        })
        .toFile(outputPath);

      const after = (await fs.stat(outputPath)).size;

      originalSize += before;
      optimizedSize += after;
      converted++;

      console.log(
        `${entry.name}: ` +
        `${(before / 1024).toFixed(0)} KB -> ` +
        `${(after / 1024).toFixed(0)} KB`
      );
    } catch (error) {
      failed++;
      console.error(
        `Failed: ${filePath}`,
        error.message
      );
    }
  }
}

await optimizeDirectory(IMAGE_DIR);

console.log("\n========== OPTIMIZATION REPORT ==========");
console.log(`Converted: ${converted}`);
console.log(`Failed: ${failed}`);

console.log(
  `Original size: ${(originalSize / 1024 / 1024).toFixed(2)} MB`
);

console.log(
  `Optimized size: ${(optimizedSize / 1024 / 1024).toFixed(2)} MB`
);

console.log(
  `Space saved: ${(
    (originalSize - optimizedSize) /
    1024 /
    1024
  ).toFixed(2)} MB`
);

console.log("Original images have been preserved.");