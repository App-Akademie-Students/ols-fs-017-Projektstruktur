// Resolves the "@/" path alias from tsconfig.json ("@/*" -> "./src/*") for node:test.
import { existsSync, statSync } from "node:fs";

const SRC = new URL("../src/", import.meta.url);

export async function resolve(specifier, context, nextResolve) {
  if (specifier.startsWith("@/")) {
    const target = new URL(specifier.slice(2), SRC);
    const candidates = [target.href + ".ts", new URL("index.ts", target.href + "/").href];
    const found = candidates.find((c) => existsSync(new URL(c)) && statSync(new URL(c)).isFile());
    if (found) return nextResolve(found, context);
  }
  return nextResolve(specifier, context);
}
