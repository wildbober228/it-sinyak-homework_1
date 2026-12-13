import { readdirSync, readFileSync } from "node:fs";
import { basename, dirname, join, relative, resolve, sep } from "node:path";

import {
  featureOf,
  isPrivateLayer,
  isTaskFolder,
  layerOf,
} from "./feature-parts.mjs";

const IMPORT_SPECIFIER = /(?:from|import)\s*["']([^"']+)["']/g;
const IMPLEMENTATION = /^(\w+Store|api)$/;
const HOOK = /^use\w+$/;
const LIBS_DIR = "libs";
const LIB_PUBLIC = /^(types|constants)$/;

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

const findLibImportProblem = (srcDir, importer, target) => {
  const [root, lib, name] = relative(srcDir, target).split(sep);

  if (root !== LIBS_DIR || !name) return undefined;
  if (isInside(dirname(importer), join(srcDir, LIBS_DIR, lib))) return null;

  if (name !== lib && !LIB_PUBLIC.test(name)) {
    return `внутренний модуль либы, импортируй её вход libs/${lib}/${lib}`;
  }

  return IMPLEMENTATION.test(name) && !canAssemble(importer)
    ? "api импортируют презентеры, их хуки и сторы; таска получает его через deps"
    : null;
};

const findAccessProblem = (srcDir, importerDir, targetDir) => {
  const owner = featureOf(targetDir);
  const layer = layerOf(targetDir);
  const where = relative(srcDir, owner) || "src";

  if (isPrivateLayer(layer)) {
    return featureOf(importerDir) === owner
      ? null
      : `logic/ — код только ${where}; потомкам — через stores/, tasks/, utils/`;
  }

  return isInside(importerDir, owner)
    ? null
    : `${layer.split(sep)[0]}/ фичи ${where} открыта только её поддереву`;
};

const findProblem = (srcDir, importer, target) => {
  const libProblem = findLibImportProblem(srcDir, importer, target);

  if (libProblem !== undefined) return libProblem;

  const targetDir = dirname(target);

  if (layerOf(targetDir) === "") return null;

  const importerDir = dirname(importer);
  const name = basename(target);
  const accessProblem = findAccessProblem(srcDir, importerDir, targetDir);

  if (accessProblem) return accessProblem;

  if (
    isTaskFolder(targetDir) &&
    name !== basename(targetDir) &&
    importerDir !== targetDir
  ) {
    return "утилиту таски импортирует только её таска, нужна другим — перенеси в utils/";
  }

  return IMPLEMENTATION.test(name) && !canAssemble(importer)
    ? "стор и api.ts импортируют презентер, его хуки и другие реализации; таска получает их через deps"
    : null;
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
