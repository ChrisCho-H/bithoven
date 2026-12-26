#!/usr/bin/env node
// Compiles a Bithoven contract and prints the script, or the compiler's error.
//
//   npm install bithoven
//   node compile.mjs contract.bithoven
//
// `bithoven` is looked up from the directory you run this in.

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const file = process.argv[2];
if (!file) {
  console.error("usage: node compile.mjs contract.bithoven");
  process.exit(2);
}

let bithoven;
try {
  bithoven = createRequire(path.join(process.cwd(), "index.js"))("bithoven");
} catch {
  console.error("The compiler is not installed here. Run: npm install bithoven");
  process.exit(2);
}

try {
  const { asm, hex } = bithoven.compile_program(fs.readFileSync(file, "utf8")).to_object();
  console.log(`asm: ${asm}\nhex: ${hex}\nsize: ${hex.length / 2} bytes`);
} catch (error) {
  console.error(String(error).replace(/^Error: /, ""));
  process.exit(1);
}
