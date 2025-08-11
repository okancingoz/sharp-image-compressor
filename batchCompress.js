const fs = require("fs").promises;
const path = require("path");
const compressImage = require("./compressor");

const IMAGES_DIR = path.join(__dirname, "images");
const OUTPUT_DIR = path.join(__dirname, "compressed-images");

async function compressAllImagesInFolder() {
  try {
    await fs.mkdir(OUTPUT_DIR, { recursive: true });

    const files = await fs.readdir(IMAGES_DIR);

    for (const file of files) {
      const ext = path.extname(file).toLowerCase();
      if (![".jpg", ".jpeg", ".png", ".webp"].includes(ext)) continue;

      const inputFile = path.join(IMAGES_DIR, file);
      const name = path.basename(file, ext);
      const outputFile = path.join(OUTPUT_DIR, `${name}-compressed${ext}`);

      console.log(`Compressing ${file}...`);

      await compressImage(inputFile, {
        outputPath: outputFile,
        quality: 75,
        width: 1024,
        createWebpFallback: true,
        webpOutputPath: path.join(OUTPUT_DIR, `${name}-compressed.webp`),
      });

      console.log(
        `Saved compressed image as ${name}-compressed${ext} in compressed-images folder`
      );
    }
  } catch (err) {
    console.error("Error processing images:", err);
  }
}

compressAllImagesInFolder();
