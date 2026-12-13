import { readdirSync, readFileSync } from "node:fs";
import { basename, dirname, join, resolve } from "node:path";

import { exportNames } from "./export-names.mjs";
import { isTask } from "./feature-parts.mjs";
import { isHelper } from "./utils-layout.mjs";

const isAdapter = (file) => basename(dirname(file)) === "adapters";
const NON_UI_MODULE = /^(\w+Store|api|http|types|constants)\.ts$/;
const NAMED_IMPORT =
  /import\s+(?:type\s+)?\{([^}]*)\}\s*from\s*["']([^"']+)["']/g;
const NAMESPACE_IMPORT = /import\s+\*\s+as\s+[\w$]+\s+from\s*["']([^"']+)["']/g;
const IMPORTED_NAME = /^(?:type\s+)?([\w$]+)/;

export const collectUsages = (srcDir) => {
  const files = readdirSync(srcDir, { recursive: true })
    .filter((file) => /\.tsx?$/.test(file))
    .map((file) => join(srcDir, file));

  const resolveSpecifier = (importer, specifier) => {
    if (specifier.startsWith("~/")) return join(srcDir, specifier.slice(2));
    if (specifier.startsWith(".")) return resolve(dirname(importer), specifier);
    return undefined;
  };

  const resolveImport = (importer, specifier) => {
    const base = resolveSpecifier(importer, specifier);
    if (!base) return undefined;

    const index = join(base, "index.ts");
    const candidates = [base, `${base}.ts`, `${base}.tsx`, index];

    return candidates.find((candidate) => files.includes(candidate));
  };

  const usages = new Map();

  for (const file of files) {
    const isModule = NON_UI_MODULE.test(basename(file));

    if (!isModule && !isTask(file) && !isHelper(file) && !isAdapter(file))
      continue;

    const source = readFileSync(file, "utf8");
    const exports = new Map();

    for (const name of exportNames(source)) {
      exports.set(name, new Set());
    }

    usages.set(file, { source, exports });
  }

  for (const importer of files) {
    const source = readFileSync(importer, "utf8");

    for (const [, names, specifier] of source.matchAll(NAMED_IMPORT)) {
      const module = usages.get(resolveImport(importer, specifier));

      for (const part of module ? names.split(",") : []) {
        const name = IMPORTED_NAME.exec(part.trim())?.[1];
        module.exports.get(name)?.add(dirname(importer));
      }
    }

    for (const [, specifier] of source.matchAll(NAMESPACE_IMPORT)) {
      const module = usages.get(resolveImport(importer, specifier));

      for (const dirs of module?.exports.values() ?? []) {
        dirs.add(dirname(importer));
      }
    }
  }

  return usages;
};
