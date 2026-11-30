import { readdirSync, readFileSync } from "node:fs";
import { basename, dirname, join, relative, resolve, sep } from "node:path";

import { featureOf } from "./feature-layout.mjs";

const IMPORT_SPECIFIER = /(?:from|import)\s*["']([^"']+)["']/g;
const LOGIC_SEGMENT = `${sep}logic${sep}`;
const IMPLEMENTATION = /^(\w+Store|api)$/;
const HOOK = /^use\w+$/;
const TRANSPORT = "http";

const isInside = (dir, root) => dir === root || dir.startsWith(`${root}${sep}`);

const resolveSpecifier = (srcDir, importer, specifier) => {
  if (specifier.startsWith("~/")) return join(srcDir, specifier.slice(2));
  if (specifier.startsWith(".")) return resolve(dirname(importer), specifier);

  return undefined;
};

const canAssemble = (importer) => {
  const name = basename(importer).replace(/\.tsx?$/, "");
  const isInLogic = basename(dirname(importer)) === "logic";

  return IMPLEMENTATION.test(name) || (HOOK.test(name) && isInLogic);
};

const findProblem = (srcDir, importer, target) => {
  const index = target.lastIndexOf(LOGIC_SEGMENT);

  if (index === -1) return null;

  const owner = target.slice(0, index);
  const importerDir = dirname(importer);
  const name = basename(target);
  const isOwnFeature = featureOf(importerDir) === owner;

  if (!isInside(importerDir, owner)) {
    return `logic/ фичи ${relative(srcDir, owner) || "src"} приватна, импорт снаружи`;
  }

  if (name === TRANSPORT && basename(importer) !== "api.ts") {
    return "транспорт http.ts импортирует только api.ts, остальные зовут api";
  }

  if (IMPLEMENTATION.test(name) && !canAssemble(importer)) {
    return "стор и api.ts импортируют презентер, его хуки и другие реализации; таска получает их через deps";
  }

  if (
    HOOK.test(name) &&
    dirname(target) === join(owner, "logic") &&
    !isOwnFeature
  ) {
    return "презентер и доп. хуки импортирует только своя фича";
  }

  return null;
};

export const collectPrivacyProblems = (srcDir) => {
  const files = readdirSync(srcDir, { recursive: true })
    .filter((file) => /\.tsx?$/.test(file))
    .map((file) => join(srcDir, file));
  const problems = [];

  for (const importer of files) {
    const source = readFileSync(importer, "utf8");

    for (const [, specifier] of source.matchAll(IMPORT_SPECIFIER)) {
      const target = resolveSpecifier(srcDir, importer, specifier);
      const problem = target && findProblem(srcDir, importer, target);

      if (problem) problems.push([importer, `«${specifier}»: ${problem}`]);
    }
  }

  return problems;
};
