#!/usr/bin/env node
/*
  Copies src/engine into docs/js/engine, so the page runs exactly the engine
  the command line runs, and writes the Arabic words of strings.js into
  docs/index.html, so the page can be read before its script starts. With
  --check it changes nothing and fails when either has drifted, which is what
  CI and the tests run.
*/
import { readdirSync, readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { STRINGS } from "../src/engine/strings.js";

const SRC = fileURLToPath(new URL("../src/engine/", import.meta.url));
const DST = fileURLToPath(new URL("../docs/js/engine/", import.meta.url));
const PAGE = fileURLToPath(new URL("../docs/index.html", import.meta.url));

/* Fills every element that carries data-t with its Arabic string. */
function words(html) {
  const text = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/`([^`]*)`/g, '<code dir="ltr">$1</code>');
  return html.replace(/(<(\w+)[^>]*\sdata-t="(\w+)"[^>]*>)[\s\S]*?(<\/\2>)/g, (m, open, tag, key, close) => open + text(STRINGS.ui[key].ar) + close);
}

export function drift() {
  const want = readdirSync(SRC).filter((f) => f.endsWith(".js")).sort();
  const have = existsSync(DST) ? readdirSync(DST).filter((f) => f.endsWith(".js")).sort() : [];
  const problems = [];
  for (const f of want) {
    if (!have.includes(f)) problems.push("missing " + f);
    else if (!readFileSync(SRC + f).equals(readFileSync(DST + f))) problems.push("differs " + f);
  }
  for (const f of have) if (!want.includes(f)) problems.push("extra " + f);
  const page = readFileSync(PAGE, "utf8");
  if (words(page) !== page) problems.push("words of index.html");
  return { want, problems };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { want, problems } = drift();
  if (process.argv.includes("--check")) {
    if (problems.length) {
      console.error("docs is out of step with src/engine: " + problems.join(", ") + ". Run node scripts/sync-web.mjs");
      process.exit(1);
    }
    console.log("docs matches src/engine");
  } else {
    mkdirSync(DST, { recursive: true });
    for (const f of readdirSync(DST)) if (!want.includes(f)) rmSync(DST + f);
    for (const f of want) writeFileSync(DST + f, readFileSync(SRC + f));
    writeFileSync(PAGE, words(readFileSync(PAGE, "utf8")));
    console.log("copied " + want.length + " engine files to docs/js/engine and wrote the words of docs/index.html");
  }
}
