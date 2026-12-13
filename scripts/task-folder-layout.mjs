import { existsSync } from "node:fs";
import { join, sep } from "node:path";

import { isFeatureName } from "./feature-parts.mjs";
import { findHelperProblem } from "./utils-layout.mjs";

const TASKS_DIR = "tasks";

export const findTaskFolderProblem = (srcDir, path) => {
  const parts = path.split(sep);
  const index = parts.lastIndexOf(TASKS_DIR);
  const depth = parts.length - index;

  const owner = parts[index - 1] ?? "";
  const isTasksHome = owner === "logic" || isFeatureName(owner);

  if (index < 1 || !isTasksHome || depth <= 2) return undefined;

  if (depth > 3) return "папка таски плоская: tasks/<таска>/<файл>.ts";

  const [folder, file] = parts.slice(index + 1);
  const entry = `${folder}.ts`;

  if (file === entry) return null;

  if (!existsSync(join(srcDir, ...parts.slice(0, -1), entry))) {
    return `у папки таски нет входа tasks/${folder}/${entry}`;
  }

  return findHelperProblem(srcDir, path, file);
};
