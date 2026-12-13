import { basename, dirname, join, relative, resolve, sep } from "node:path";

import { collectUsages } from "./collect-usages.mjs";
import { collectLayoutProblems } from "./feature-layout.mjs";
import {
  featureOf,
  isTaskFolder,
  layerOf,
  privateLayer,
  publicLayer,
} from "./feature-parts.mjs";
import { collectPrivacyProblems } from "./logic-privacy.mjs";

const ROOT = resolve(import.meta.dirname, "..");
const SRC = join(ROOT, "src");
const LIBS_DIR = "libs";

const display = (path) => relative(ROOT, path).split(sep).join("/");

const commonFeature = (dirs) => {
  const [first, ...rest] = [...dirs].map((dir) => featureOf(dir).split(sep));
  let length = first.length;

  for (const parts of rest) {
    let index = 0;
    while (index < length && parts[index] === first[index]) index += 1;
    length = index;
  }

  let ancestor = first.slice(0, length).join(sep);

  while (basename(ancestor) === "components") ancestor = dirname(ancestor);

  return ancestor;
};

const findProblem = (file, source, name, importerDirs, fileImporters) => {
  const where = `${display(file)}: «${name}»`;
  const isUsedInside =
    source.match(new RegExp(`\\b${name}\\b`, "g")).length > 1;

  if (importerDirs.size === 0) {
    return isUsedInside
      ? `${where} никто не импортирует — убери export`
      : `${where} нигде не используется — удали`;
  }

  const moduleDir = dirname(file);

  if (relative(SRC, moduleDir).split(sep)[0] === LIBS_DIR) return null;

  if (
    isTaskFolder(moduleDir) &&
    basename(file, ".ts") !== basename(moduleDir)
  ) {
    return null;
  }

  const target = commonFeature(
    isUsedInside ? [...importerDirs, moduleDir] : importerDirs,
  );
  const isShared = [...fileImporters].some((dir) => featureOf(dir) !== target);
  const layer = layerOf(moduleDir);
  const wanted = isShared ? publicLayer(layer) : privateLayer(layer);

  if (target === featureOf(moduleDir) && wanted === layer) return null;

  const usage = isShared
    ? `нужен потомкам ${display(target)}/`
    : `нужен только ${display(target)}/`;

  return `${where} — ${usage}, перенеси в ${display(join(target, wanted))}/`;
};

const problems = [
  ...collectLayoutProblems(SRC),
  ...collectPrivacyProblems(SRC),
].map(([file, problem]) => `${display(file)}: ${problem}`);
let checked = 0;

for (const [file, { source, exports }] of collectUsages(SRC)) {
  const fileImporters = new Set(
    [...exports.values()].flatMap((dirs) => [...dirs]),
  );

  for (const [name, importerDirs] of exports) {
    const problem = findProblem(
      file,
      source,
      name,
      importerDirs,
      fileImporters,
    );

    checked += 1;
    if (problem) problems.push(problem);
  }
}

if (problems.length > 0) {
  console.error(problems.join("\n"));
  console.error(
    `\nНарушений: ${problems.length}. Правила — ARCHITECTURE.md, разделы 2 и 3.`,
  );
  process.exit(1);
}

console.log(
  `Раскладка, приватность logic/ и размещение экспортов: проверено ${checked}, нарушений нет.`,
);
