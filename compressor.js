const sharp = require("sharp");
const fs = require("fs").promises;
const path = require("path");

/**
 * Compress an image and save it, optionally output both original format and webp.
 *
 * @param {string|Buffer} input - Input image path or buffer.
 * @param {Object} options
 * @param {string} [options.format] - Output format for main compressed image (jpeg, png, webp).
 * @param {number} [options.quality=80] - Compression quality.
 * @param {string} [options.outputPath] - Output path for main compressed image.
 * @param {boolean} [options.createWebpFallback=true] - If true and input format isn't webp, also create webp output.
 * @param {string} [options.webpOutputPath] - Optional path for webp output (default: outputPath with .webp extension).
 * @returns {Promise<void>}
 */
async function compressImage(input, options = {}) {
  const {
    format,
    quality = 80,
    outputPath,
    createWebpFallback = true,
    webpOutputPath,
    width,
  } = options;

  if (!outputPath) throw new Error("outputPath is required");

  let inputFormat = null;
  if (typeof input === "string") {
    inputFormat = path.extname(input).toLowerCase().slice(1);
  }

  async function compressToFormat(formatToUse, outputFile) {
    let image = sharp(input);

    if (width) {
      image = image.resize({ width });
    }

    switch (formatToUse) {
      case "jpeg":
      case "jpg":
        image = image.jpeg({ quality, mozjpeg: true });
        break;
      case "png":
        image = image.png({ compressionLevel: 9 });
        break;
      case "webp":
        image = image.webp({ quality });
        break;
      default:
        break;
    }

    const buffer = await image.toBuffer();
    await fs.writeFile(outputFile, buffer);
  }

  await compressToFormat(format || inputFormat, outputPath);

  if (createWebpFallback && inputFormat !== "webp") {
    const webpPath = webpOutputPath || outputPath.replace(/\.[^/.]+$/, ".webp");
    await compressToFormat("webp", webpPath);
  }
}

module.exports = compressImage;
