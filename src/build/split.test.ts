import assert from "node:assert/strict";
import { test } from "node:test";

import { breedData } from "../breeds/data";
import { licenses } from "../registry/licenses";
import { sources } from "../registry/sources";
import type { BreedFile, CatalogIndex } from "./split";
import { referencedIds, splitCatalog } from "./split";

const split = splitCatalog({ breeds: breedData, sources, licenses });

test("index lists every breed once, sorted by name", () => {
  const index = JSON.parse(split.files.get("index.json")!) as CatalogIndex;
  assert.equal(index.breeds.length, breedData.length);
  assert.equal(new Set(index.breeds.map((b) => b.slug)).size, breedData.length);
  const names = index.breeds.map((b) => b.name.toLowerCase());
  assert.deepEqual(names, [...names].sort((a, b) => a.localeCompare(b)));
});

test("each breed file holds the breed and every source and license it cites", () => {
  const index = JSON.parse(split.files.get("index.json")!) as CatalogIndex;
  for (const entry of index.breeds) {
    const raw = split.files.get(entry.file);
    assert.ok(raw, `missing ${entry.file}`);
    const file = JSON.parse(raw) as BreedFile;
    assert.equal(file.breed.slug, entry.slug);
    for (const id of file.breed.references) assert.ok(file.sources[id], `${entry.slug}: source ${id}`);
    for (const image of file.breed.images) {
      if (image.licenseId) assert.ok(file.licenses[image.licenseId], `${entry.slug}: license ${image.licenseId}`);
    }
    const used = referencedIds(file.breed, sources, licenses);
    assert.deepEqual(Object.keys(file.sources).sort(), [...used.sources].sort());
  }
});

test("output is stable: same input, same file names and version", () => {
  const again = splitCatalog({ breeds: breedData, sources, licenses });
  assert.deepEqual([...again.files.keys()], [...split.files.keys()]);
  assert.equal(again.version.catalogVersion, split.version.catalogVersion);
});
