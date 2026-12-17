import fs from "node:fs";
import path from "node:path";
import pixelmatch from "pixelmatch";
import { PNG } from "pngjs";

export type Region = { x: number; y: number; width: number; height: number };

/** Percent of pixels that differ from the Figma picture. Writes design | build | diff side by side. */
export async function compare(shot: Buffer, node: string, name: string, region?: Region) {
  const design = PNG.sync.read(fs.readFileSync(path.resolve(__dirname, `../../../design-data/screens/${node}.png`)));
  const full = PNG.sync.read(shot);
  const r = region ?? { x: 0, y: 0, width: full.width, height: full.height };
  const { width, height } = r;
  const crop = (source: PNG) => {
    const out = new PNG({ width, height });
    PNG.bitblt(source, out, r.x, r.y, Math.min(width, source.width - r.x), Math.min(height, source.height - r.y), 0, 0);
    return out;
  };
  const expected = crop(design);
  const actual = crop(full);
  const diff = new PNG({ width, height });
  const count = pixelmatch(expected.data, actual.data, diff.data, width, height, { threshold: 0.1 });

  const sheet = new PNG({ width: width * 3, height });
  [expected, actual, diff].forEach((img, i) => PNG.bitblt(img, sheet, 0, 0, width, height, width * i, 0));
  fs.mkdirSync("test-results-visual", { recursive: true });
  fs.writeFileSync(`test-results-visual/${name}.png`, PNG.sync.write(sheet));
  return (count / (width * height)) * 100;
}
