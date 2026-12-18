/**
 * Splits the catalog into files the app downloads one at a time:
 *
 *   index.json                 every breed's list row (name, aliases, summary, photo)
 *   breeds/<slug>.<hash>.json  one breed, with only the sources and licenses it uses
 *   version.json               catalog version, for a cheap "anything new?" check
 *
 * A breed file's name carries a hash of its content, so it never changes once
 * published and can be cached forever. index.json names the current file of
 * each breed; it is the only file that must be re-read to see updates.
 */

import { createHash } from "node:crypto";

import {
  SCHEMA_VERSION,
  type Breed,
  type License,
  type Source,
} from "../schema/breed.types";

export interface IndexEntry {
  slug: string;
  name: string;
  alternateNames: string[];
  group: string | null;
  /** One line. The full description is in the breed file. */
  summary: string | null;
  imageUrl: string | null;
  /** Path of this breed's file, relative to index.json. */
  file: string;
}

export interface CatalogIndex {
  schemaVersion: typeof SCHEMA_VERSION;
  catalogVersion: string;
  breeds: IndexEntry[];
}

export interface BreedFile {
  schemaVersion: typeof SCHEMA_VERSION;
  breed: Breed;
  sources: Record<string, Source>;
  licenses: Record<string, License>;
}

export interface CatalogVersion {
  schemaVersion: typeof SCHEMA_VERSION;
  catalogVersion: string;
  breedCount: number;
}

export interface SplitCatalog {
  index: CatalogIndex;
  version: CatalogVersion;
  /** Path relative to the output folder → file contents. */
  files: Map<string, string>;
}

export function splitCatalog(input: {
  breeds: readonly Breed[];
  sources: Record<string, Source>;
  licenses: Record<string, License>;
}): SplitCatalog {
  const files = new Map<string, string>();
  const entries: IndexEntry[] = [];

  const breeds = [...input.breeds].sort((a, b) => a.slug.localeCompare(b.slug));
  for (const breed of breeds) {
    const used = referencedIds(breed, input.sources, input.licenses);
    const file: BreedFile = {
      schemaVersion: SCHEMA_VERSION,
      breed,
      sources: pick(input.sources, used.sources),
      licenses: pick(input.licenses, used.licenses),
    };
    const json = JSON.stringify(file);
    const path = `breeds/${breed.slug}.${hash(json)}.json`;
    files.set(path, json);
    entries.push(indexEntry(breed, path));
  }

  entries.sort((a, b) => a.name.toLowerCase().localeCompare(b.name.toLowerCase()));
  const catalogVersion = hash(JSON.stringify(entries));
  const index: CatalogIndex = { schemaVersion: SCHEMA_VERSION, catalogVersion, breeds: entries };
  const version: CatalogVersion = { schemaVersion: SCHEMA_VERSION, catalogVersion, breedCount: entries.length };

  files.set("index.json", JSON.stringify(index));
  files.set("version.json", JSON.stringify(version));
  return { index, version, files };
}

function indexEntry(breed: Breed, file: string): IndexEntry {
  const first = breed.images[0];
  return {
    slug: breed.slug,
    name: breed.name,
    alternateNames: breed.alternateNames,
    group: nonEmpty(breed.group),
    summary: nonEmpty(breed.overview.summary),
    imageUrl: first ? nonEmpty(first.url) : null,
    file,
  };
}

/**
 * Every source and license id the breed mentions, wherever it appears
 * (references, evidence, image licenses). Walking all strings keeps this
 * correct when the schema gains new places that cite a source.
 */
export function referencedIds(
  breed: Breed,
  sources: Record<string, Source>,
  licenses: Record<string, License>,
): { sources: Set<string>; licenses: Set<string> } {
  const found = { sources: new Set<string>(), licenses: new Set<string>() };
  const walk = (value: unknown): void => {
    if (typeof value === "string") {
      if (Object.hasOwn(sources, value)) found.sources.add(value);
      if (Object.hasOwn(licenses, value)) found.licenses.add(value);
    } else if (Array.isArray(value)) {
      for (const item of value) walk(item);
    } else if (value !== null && typeof value === "object") {
      for (const item of Object.values(value)) walk(item);
    }
  };
  walk(breed);
  return found;
}

function pick<T>(all: Record<string, T>, ids: Set<string>): Record<string, T> {
  const out: Record<string, T> = {};
  for (const id of [...ids].sort()) {
    const value = all[id];
    if (value !== undefined) out[id] = value;
  }
  return out;
}

function hash(text: string): string {
  return createHash("sha256").update(text).digest("hex").slice(0, 12);
}

function nonEmpty(value: string | null | undefined): string | null {
  return typeof value === "string" && value.trim() !== "" ? value.trim() : null;
}
