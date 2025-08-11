# Sharp Image Compressor

A simple and efficient Node.js image compressor using [Sharp](https://sharp.pixelplumbing.com/), supporting batch processing, resizing, and WebP conversion.

---

## Features

- Compress single or multiple images in a folder
- Resize images by width to reduce file size
- Output original format and optional WebP fallback
- Configurable quality settings
- Saves compressed images in a separate output folder

---

## Installation

```bash
git clone https://github.com/your-username/sharp-image-compressor.git
cd sharp-image-compressor
npm install
```

---

## Usage

### Batch compress all images in the `images` folder

Put your images inside the `images` folder, then run:

```bash
node batchCompress.js
```

Compressed images will be saved in the `compressed-images` folder with `-compressed` suffix.

---

### Compress a single image

You can also compress a single image by passing the filename as an argument:

```bash
node batchCompress.js myphoto.jpg
```

---

## Configuration

You can customize compression settings in the script, such as:

- `quality`: Compression quality (default: 75)
- `width`: Resize width in pixels (default: 1024)
- `createWebpFallback`: Create WebP version alongside original (default: true)

Modify these options in `batchCompress.js` or adjust the code to accept CLI flags.

---

## Project Structure

```
/compressor.js         # Core compression functions
/batchCompress.js      # CLI script for batch or single compression
/images/               # Input images folder
/compressed-images/    # Output compressed images folder
/index.js             # Optional entry point or example usage
```

---

## Dependencies

- [Sharp](https://sharp.pixelplumbing.com/) - High performance Node.js image processing
- Node.js v14+ recommended

---

## Contributing

Feel free to open issues or submit pull requests.  
Please follow the code style and add meaningful commit messages.

---

## License

MIT License © [Okan Cingoz]

---

## Author

[Okan Cingoz] - [okanc.ngoz@gmail.com]
