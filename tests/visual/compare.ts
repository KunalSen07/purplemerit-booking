import fs from "node:fs";
import path from "node:path";
import pixelmatch from "pixelmatch";
import { PNG } from "pngjs";

/** Percent of pixels that differ from the Figma picture. Writes design | build | diff side by side. */
export async function compare(shot: Buffer, node: string, name: string) {
  const design = PNG.sync.read(fs.readFileSync(path.resolve(__dirname, `../../../design-data/screens/${node}.png`)));
  const actual = PNG.sync.read(shot);
  const { width, height } = actual;
  const expected = new PNG({ width, height });
  PNG.bitblt(design, expected, 0, 0, Math.min(width, design.width), Math.min(height, design.height), 0, 0);
  const diff = new PNG({ width, height });
  const count = pixelmatch(expected.data, actual.data, diff.data, width, height, { threshold: 0.1 });

  const sheet = new PNG({ width: width * 3, height });
  [expected, actual, diff].forEach((img, i) => PNG.bitblt(img, sheet, 0, 0, width, height, width * i, 0));
  fs.mkdirSync("test-results-visual", { recursive: true });
  fs.writeFileSync(`test-results-visual/${name}.png`, PNG.sync.write(sheet));
  return (count / (width * height)) * 100;
}
