/**
 * Writes the catalog as separate files for hosting, after the same
 * validation as `npm run build`:
 *
 *   npm run build:split
 *
 * Output: dist/catalog/{version.json,index.json,breeds/*.json}. The folder is
 * emptied first, so it holds only the current files. Deploy it with
 * `npm run deploy:catalog` (Firebase Hosting), and copy index.json into the
 * app as dog/assets/breed/index.json so the breed list works offline.
 */

import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { breedData } from "../breeds/data";
import { licenses } from "../registry/licenses";
import { sources } from "../registry/sources";
import { validateCatalog } from "../validate/rules";
import { splitCatalog } from "./split";

const here = dirname(fileURLToPath(import.meta.url));
const OUTPUT = resolve(here, "../../dist/catalog");

const result = validateCatalog({ breeds: breedData, sources, licenses });
for (const issue of result.errors) {
  const where = issue.breed ? `${issue.breed} › ${issue.path}` : issue.path;
  console.error(`ERROR  ${where}: ${issue.message}`);
}
if (result.errors.length > 0) {
  console.error(`\n${result.errors.length} error(s); dist/catalog was not written.`);
  process.exit(1);
}

const split = splitCatalog({ breeds: breedData, sources, licenses });

rmSync(OUTPUT, { recursive: true, force: true });
let bytes = 0;
let largest = 0;
for (const [path, json] of split.files) {
  const target = resolve(OUTPUT, path);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, json, "utf8");
  const size = Buffer.byteLength(json);
  bytes += size;
  if (path.startsWith("breeds/")) largest = Math.max(largest, size);
}

const kib = (n: number) => `${(n / 1024).toFixed(1)} KiB`;
console.log(
  `Wrote ${split.files.size} files to ${OUTPUT} (${kib(bytes)}): ` +
    `${split.version.breedCount} breeds, catalogVersion ${split.version.catalogVersion}, ` +
    `index.json ${kib(Buffer.byteLength(split.files.get("index.json") ?? ""))}, ` +
    `largest breed file ${kib(largest)}`,
);
