import fs from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const PUBLIC = path.join(ROOT, "public");
const SRC = path.join(ROOT, "src");

const imageMap = new Map();
const unresolved = new Set();

let updatedFiles = 0;
let updatedReferences = 0;

async function walk(directory, callback) {
  const entries = await fs.readdir(directory, {
    withFileTypes: true,
  });

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      await walk(fullPath, callback);
    } else {
      await callback(fullPath);
    }
  }
}

await walk(path.join(PUBLIC, "images"), async (file) => {
  if (path.extname(file).toLowerCase() !== ".webp") {
    return;
  }

  const relative =
    "/" + path.relative(PUBLIC, file).replace(/\\/g, "/");

  imageMap.set(relative.toLowerCase(), relative);
});

console.log(`Indexed ${imageMap.size} WebP images.\n`);

await walk(SRC, async (file) => {
  const extension = path.extname(file).toLowerCase();

  if (
    ![
      ".ts",
      ".tsx",
      ".js",
      ".jsx",
      ".css",
      ".scss",
      ".json",
      ".mdx",
    ].includes(extension)
  ) {
    return;
  }

  const original = await fs.readFile(file, "utf8");

  const updated = original.replace(
    /\/images\/[^"'`\s()<>?#]+?\.(?:png|jpe?g)\b/gi,
    (match, offset, source) => {
      const preceding = source.slice(0, offset);

      if (/(?:https?:)?\/\/[^"'`\s()<>]*$/i.test(preceding)) {
        return match;
      }

      const webpPath = match.replace(
        /\.(png|jpe?g)$/i,
        ".webp"
      );

      const actualPath = imageMap.get(
        webpPath.toLowerCase()
      );

      if (!actualPath) {
        unresolved.add(match);
        return match;
      }

      updatedReferences++;

      console.log(`${match} -> ${actualPath}`);

      return actualPath;
    }
  );

  if (updated !== original) {
    await fs.writeFile(file, updated, "utf8");

    updatedFiles++;

    console.log(
      `Updated: ${path.relative(ROOT, file)}\n`
    );
  }
});

console.log("\n========== UPDATE REPORT ==========");

console.log(`WebP images indexed: ${imageMap.size}`);
console.log(`Files updated: ${updatedFiles}`);
console.log(`References updated: ${updatedReferences}`);
console.log(`Unresolved references: ${unresolved.size}`);

if (unresolved.size > 0) {
  console.log("\nReview these references:");

  for (const reference of unresolved) {
    console.log(reference);
  }
}

console.log("\nOriginal images have not been deleted.");