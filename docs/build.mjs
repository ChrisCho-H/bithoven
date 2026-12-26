// Builds the documentation site into docs/dist, laid out like the published
// site: the docs in dist/docs, and a page in front that leads there.
//
//   npm install
//   npm run build
//
// Pages are Markdown files in content/. Three things keep them honest:
//   - contracts come straight from ../example, whose spends are tested by
//     tests/example_spends.rs;
//   - compiled scripts come from the published `bithoven` package;
//   - every ```bithoven sample on a page is compiled, and the build stops if one
//     does not compile, or does not fail with the error the page says.
//
// A page can have these commands, each on a line of its own:
//   {{contract htlc}}  the source of example/htlc.bithoven
//   {{script htlc}}    its compiled script
//   {{spends htlc}}    who can spend it and how, from example/examples.json
//   {{library}}        all contracts, by category
//   {{opcodes}}        the table of statements and their opcodes
//   {{file path}}      a file of the repository, as a code block
//   {{include path}}   a Markdown file of the repository, as part of the page
// Links between pages look like [text](page:guides/timelocks#common-mistakes).
// A sample that must fail starts with ```bithoven error=NoReturn.
//
// Besides HTML, the build writes a Markdown copy of each page, llms.txt and
// llms-full.txt for AI tools, and a sitemap for search engines.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { compile_program } from "bithoven";
import { Marked } from "marked";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO_DIR = path.join(HERE, "..");
const DIST = path.join(HERE, "dist");

const SITE = "https://bithoven-lang.github.io/bithoven";
const DOCS = `${SITE}/docs`;
const IDE = `${SITE}/ide/`;
const REPO = "https://github.com/ChrisCho-H/bithoven";
const SECTIONS = {
  contracts: { title: "Contracts", index: true },
  guides: { title: "Guides and reference", index: false },
};

const read = (...parts) => fs.readFileSync(path.join(...parts), "utf8");
const escapeHtml = (text) =>
  text.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const slugify = (text) =>
  text.toLowerCase().replace(/<[^>]+>|[`'’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// ---------------------------------------------------------------------------
// Contracts
// ---------------------------------------------------------------------------

const { examples } = JSON.parse(read(REPO_DIR, "example/examples.json"));

for (const example of examples) {
  example.source = read(REPO_DIR, `example/${example.id}.bithoven`).trim();
  example.target = /pragma\s+bithoven\s+target\s+(\w+)/.exec(example.source)[1];
  const { asm, hex } = compile_program(example.source).to_object();
  Object.assign(example, { asm, hex, size: hex.length / 2 });
}
const byId = new Map(examples.map((e) => [e.id, e]));
const byCategory = new Map(examples.map((e) => [e.category, []]));
for (const e of examples) byCategory.get(e.category).push(e);

function contract(id) {
  const example = byId.get(id);
  if (!example) throw new Error(`no example called ${id}`);
  return example;
}

const OUTPUT = { legacy: "P2SH", segwit: "P2WSH", taproot: "P2TR script path" };

/** The compiled script with names instead of raw keys and hashes, one step per line. */
function readableScript({ source, asm }) {
  const names = new Map();
  for (const [, variable, key] of source.matchAll(/\(\s*(\w+)\s*,\s*"([0-9a-f]{64,66})"\s*\)/g)) {
    names.set(key, `<${variable.replace(/^sig_/, "")}'s key>`);
  }
  for (const [, variable, hash] of source.matchAll(/(\w+)\)+\s*==\s*"([0-9a-f]{40,64})"/g)) {
    names.set(hash, `<hash of ${variable}>`);
  }
  const words = [];
  const tokens = asm.split(" ");
  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];
    if (/^OP_PUSHBYTES_/.test(token)) {
      const data = tokens[++i];
      const number = () => parseInt(data.match(/../g).reverse().join(""), 16);
      words.push(names.get(data) ?? `<${data.length <= 10 ? number() : data}>`);
    } else {
      words.push(
        token
          .replace(/^OP_PUSHNUM_/, "OP_")
          .replace(/^OP_CSV$/, "OP_CHECKSEQUENCEVERIFY")
          .replace(/^OP_CLTV$/, "OP_CHECKLOCKTIMEVERIFY"),
      );
    }
  }
  const lines = [];
  let depth = 0;
  let line = [];
  const flush = () => {
    if (line.length) lines.push("    ".repeat(depth) + line.join(" "));
    line = [];
  };
  words.forEach((word, i) => {
    if (word === "OP_ELSE" || word === "OP_ENDIF") {
      flush();
      depth--;
    }
    line.push(word);
    const waitsForDrop = words[i + 1] === "OP_DROP";
    const endsStep = /(IF|ELSE|ENDIF|DROP|VERIFY|CHECKSIG|CHECKMULTISIG|NUMEQUAL)$/.test(word);
    if (endsStep && !waitsForDrop) flush();
    if (word === "OP_IF" || word === "OP_ELSE") depth++;
  });
  flush();
  return lines.join("\n");
}

/** One witness item, described for a table. */
function describeItem(text) {
  const [variable, value] = text.split(" = ");
  const who = /^signature\((.*)\)$/.exec(value)?.[1];
  if (who) return `\`${variable}\``;
  if (/^secret\(/.test(value)) return `\`${variable}\` (the secret)`;
  if (value === "true") return `\`01\` (${variable} is true)`;
  if (value === "false") return `empty (${variable} is false)`;
  if (variable === "(extra item)") return "empty (extra item for `OP_CHECKMULTISIG`)";
  return `empty (no ${variable})`;
}

/** Virtual size of a transaction with this one input and one P2WPKH output. */
function spendSize({ target, size }, items) {
  const bytes = items.map((item) => {
    const value = item.split(" = ")[1];
    if (value.startsWith("signature(")) return target === "taproot" ? 64 : 72;
    if (value.startsWith("secret(")) return 32;
    return value === "true" ? 1 : 0;
  });
  const push = (n) => (n < 253 ? 1 : 3) + n;
  const stack = bytes.reduce((sum, n) => sum + push(n), 0) + push(size);
  const fixed = 4 + 4 + 1 + 1 + 40 + 31;
  if (target === "legacy") {
    // Pushes in scriptSig: one length byte each, OP_PUSHDATA1 for a longer script.
    const scriptSig = stack + (size > 75 ? 1 : 0);
    return fixed + push(scriptSig);
  }
  const control = target === "taproot" ? push(33) : 0;
  return Math.ceil(((fixed + 1) * 4 + 2 + 1 + stack + control) / 4);
}

function spendsTable(example) {
  const last = { legacy: "script", segwit: "script", taproot: "script, control block" };
  const rows = example.spends.map(({ name, who, older, after, witness }) => {
    const fields = [
      older && `version 2, \`nSequence\` = ${older}`,
      after && `\`nLockTime\` ≥ ${after}, \`nSequence\` below \`0xffffffff\``,
    ].filter(Boolean);
    const items = [...witness].reverse().map(describeItem);
    const stack = [...items, last[example.target]].join(", ");
    return `| ${name} | ${who} | ${fields.join("; ") || "nothing special"} | ${stack} | ${spendSize(example, witness)} vB |`;
  });
  const where = example.target === "legacy" ? "`scriptSig` pushes" : "Witness items";
  return [
    `| Path | Who and when | Transaction needs | ${where}, in order | Size, 1 input and 1 output |`,
    "|---|---|---|---|---|",
    ...rows,
  ].join("\n");
}

function contractBlock(id) {
  const example = contract(id);
  return [
    "```bithoven",
    example.source,
    "```",
    "",
    `[Open in the web IDE](${IDE}?example=${id}) · [Source file](${REPO}/blob/main/example/${id}.bithoven)`,
  ].join("\n");
}

function scriptBlock(id, forPeople) {
  const example = contract(id);
  const hex = `\`\`\`text\n${example.hex}\n\`\`\``;
  return [
    `Bithoven compiles it to this script (${OUTPUT[example.target]}, ${example.size} bytes):`,
    "",
    "```script",
    readableScript(example),
    "```",
    "",
    forPeople ? `<details><summary>Hex</summary>\n\n${hex}\n\n</details>` : `Hex:\n\n${hex}`,
  ].join("\n");
}

/** Each construct next to the opcodes it compiles to, compiled here. */
function opcodeTable() {
  const key = "03be2ea5e9aecbf18e6b252057a8f7a03c9b1f024dab2ed1e577e1c9cea2120a84";
  const key2 = "02bd424d4193e518454eb45bb3f5194e24445374e0bae5fdf2d31be12a5d483933";
  const hash = "c8".repeat(32);
  const x = (k) => k.slice(2);
  // [what you write, declaration, statements, target]
  const rows = [
    ["older 144;", "", "older 144;"],
    ["after 1050000;", "", "after 1050000;"],
    ['checksig(sig, "<key>")', "", ""],
    ['verify checksig(sig_a, "<key>");', "sig_a: signature", `verify checksig(sig_a, "${key2}");`],
    [
      'checksig[2, (sig_a, "<A>"), (sig_b, "<B>")] (segwit, legacy)',
      "sig_a: signature, sig_b: signature",
      `verify checksig[2, (sig_a, "${key}"), (sig_b, "${key2}")];`,
    ],
    [
      'checksig[2, (sig_a, "<A>"), (sig_b, "<B>")] (taproot)',
      "sig_a: signature, sig_b: signature",
      `verify checksig[2, (sig_a, "${x(key)}"), (sig_b, "${x(key2)}")];`,
      "taproot",
    ],
    ['verify sha256(s) == "<hash>";', "s: string", `verify sha256(s) == "${hash}";`],
    ['verify sha256(sha256(s)) == "<hash>";', "s: string", `verify sha256(sha256(s)) == "${hash}";`],
    [
      'verify ripemd160(sha256(s)) == "<hash>";',
      "s: string",
      `verify ripemd160(sha256(s)) == "${hash.slice(0, 40)}";`,
    ],
    ["verify len(s) == 32;", "s: string", "verify len(s) == 32;"],
    ["verify a + b == 7;", "a: number, b: number", "verify a + b == 7;"],
    ["verify a > 3;", "a: number", "verify a > 3;"],
    ["verify max(a, b) <= 9;", "a: number, b: number", "verify max(a, b) <= 9;"],
    ["verify a && b;", "a: bool, b: bool", "verify a && b;"],
    ["verify !a;", "a: bool", "verify !a;"],
  ];
  const lines = rows.map(([write, declaration, statements, target = "segwit"]) => {
    const own = target === "taproot" ? x(key) : key;
    const items = [declaration, "sig: signature"].filter(Boolean).join(", ");
    const source = `pragma bithoven version 0.1.0; pragma bithoven target ${target};
      (${items}) { ${statements} return checksig(sig, "${own}"); }`;
    let asm = readableScript({ source: "", asm: compile_program(source).to_object().asm });
    const tail = readableScript({
      source: "",
      asm: compile_program(
        `pragma bithoven version 0.1.0; pragma bithoven target ${target};
         (sig: signature) { return checksig(sig, "${own}"); }`,
      ).to_object().asm,
    });
    asm = asm.replace(/\n/g, " ");
    if (statements) asm = asm.slice(0, asm.lastIndexOf(tail)).trim();
    const named = asm
      .replaceAll(`<${hash}>`, "<hash>")
      .replaceAll(`<${hash.slice(0, 40)}>`, "<hash>")
      .replaceAll(`<${key}>`, write.includes("<A>") ? "<A>" : "<key>")
      .replaceAll(`<${key2}>`, write.includes("<A>") ? "<B>" : "<key>")
      .replaceAll(`<${x(key)}>`, "<A>")
      .replaceAll(`<${x(key2)}>`, "<B>");
    const [code, note] = write.split(/ (?=\((?:segwit|taproot))/);
    return `| \`${code.replaceAll("|", "\\|")}\`${note ? ` ${note}` : ""} | \`${named}\` |`;
  });
  return ["| You write | It compiles to |", "|---|---|", ...lines].join("\n");
}

/** The contracts grouped by category, each linked to its page. */
function library(link) {
  return [...byCategory]
    .map(([category, list]) => {
      const rows = list.map((e) => {
        const page = pageBySlug.get(`contracts/${e.page}`);
        return `| [${e.title}](${link(page)}) | ${e.summary} | ${e.difficulty} | [Open in IDE](${IDE}?example=${e.id}) |`;
      });
      return [`## ${category}`, "", "| Contract | What it does | Level | Try it |", "|---|---|---|---|", ...rows].join("\n");
    })
    .join("\n\n");
}

// ---------------------------------------------------------------------------
// Pages
// ---------------------------------------------------------------------------

function loadPage(section, file) {
  const text = read(HERE, "content", section, file);
  const [, front, body] = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(text);
  const meta = Object.fromEntries(
    front.split("\n").map((line) => {
      const at = line.indexOf(":");
      return [line.slice(0, at).trim(), line.slice(at + 1).trim()];
    }),
  );
  const slug = file.replace(/\.md$/, "");
  for (const field of ["title", "nav", "description", "order"]) {
    if (!meta[field]) throw new Error(`${section}/${file} has no ${field}`);
  }
  if (meta.description.length > 165) {
    throw new Error(`${section}/${file}: description is ${meta.description.length} characters`);
  }
  const isIndex = slug === "index";
  const id = isIndex ? section : `${section}/${slug}`;
  return {
    ...meta,
    order: Number(meta.order),
    section,
    slug,
    id,
    body: body.trim(),
    url: `${DOCS}/${id}/`,
    markdownUrl: `${DOCS}/${id}.md`,
  };
}

const pages = Object.keys(SECTIONS).flatMap((section) =>
  fs
    .readdirSync(path.join(HERE, "content", section))
    .filter((file) => file.endsWith(".md"))
    .map((file) => loadPage(section, file))
    .sort((a, b) => a.order - b.order),
);
const pageBySlug = new Map(pages.map((page) => [page.id, page]));

for (const example of examples) {
  const page = pageBySlug.get(`contracts/${example.page}`);
  if (!page?.body.includes(`{{contract ${example.id}}}`)) {
    throw new Error(`content/contracts/${example.page}.md does not show ${example.id}`);
  }
}

/** Compiles the ```bithoven samples on a page and adds the compiler's message to the failing ones. */
function checkSamples(page, markdown) {
  return markdown.replace(/```bithoven([^\n]*)\n([\s\S]*?)```/g, (block, info, code) => {
    const expected = /error=(\w+)/.exec(info)?.[1];
    let message = "";
    try {
      compile_program(code);
    } catch (error) {
      message = String(error).replace(/^Error: /, "");
    }
    if (!expected) {
      if (message) throw new Error(`${page.id}: a sample does not compile: ${message}\n${code}`);
      return `\`\`\`bithoven\n${code}\`\`\``;
    }
    if (!message.includes(`: ${expected}(`)) {
      throw new Error(`${page.id}: expected ${expected}, got ${message || "no error"}\n${code}`);
    }
    return `\`\`\`bithoven\n${code}\`\`\`\n\n\`\`\`text\n${message}\n\`\`\``;
  });
}

/** Fills in {{...}} lines. `forPeople` is false for the Markdown copies. */
function expand(page, forPeople) {
  const link = (other) => (forPeople ? relative(page, `${other.id}/`) : other.markdownUrl);
  const commands = {
    contract: (id) => contractBlock(id),
    script: (id) => scriptBlock(id, forPeople),
    spends: (id) => spendsTable(contract(id)),
    opcodes: () => opcodeTable(),
    library: () => library(link),
    file: (name) => {
      const language = { ".mjs": "js", ".json": "json", ".ts": "js" }[path.extname(name)] ?? "text";
      return `\`\`\`${language}\n${read(REPO_DIR, name).trim()}\n\`\`\``;
    },
    include: (name) => read(REPO_DIR, name).replace(/^---\n[\s\S]*?\n---\n/, "").trim(),
  };
  const filled = page.body.replace(/^\{\{(\w+)(?: (.+))?\}\}$/gm, (_, name, argument) => {
    if (!commands[name]) throw new Error(`${page.id}: unknown command ${name}`);
    return commands[name](argument);
  });
  // Links between pages are written as page:contracts/htlc or page:contracts/htlc#mistakes.
  const linked = filled.replace(/\]\(page:([\w/-]+)(#[\w-]+)?\)/g, (_, id, hash = "") => {
    const other = pageBySlug.get(id);
    if (!other) throw new Error(`${page.id}: link to missing page ${id}`);
    return `](${link(other)}${hash})`;
  });
  return checkSamples(page, linked);
}

/** A relative link, so the site works at any address. */
function relative(page, target) {
  return "../".repeat(page.id.split("/").length) + target;
}

// ---------------------------------------------------------------------------
// HTML
// ---------------------------------------------------------------------------

const GRAMMAR = {
  bithoven: [
    ["comment", /\/\*[\s\S]*?\*\/|\/\/[^\n]*/],
    ["string", /"[^"\n]*"/],
    ["keyword", /\b(?:pragma|if|else|return|verify|true|false)\b/],
    ["type", /\b(?:signature|bool|string|number)\b/],
    ["function", /\b(?:checksig|older|after|sha256|ripemd160|len|max|min|abs|negate)\b/],
    ["number", /\b\d[\d.]*\b/],
  ],
  js: [
    ["comment", /\/\*[\s\S]*?\*\/|\/\/[^\n]*/],
    ["string", /"[^"\n]*"|'[^'\n]*'|`[^`]*`/],
    ["keyword", /\b(?:import|export|from|const|let|function|return|await|async|new|if|throw|for|of|default)\b/],
    ["number", /\b(?:0x[\da-f]+|\d[\d_]*n?)\b/],
  ],
  bash: [
    ["comment", /(?<=^|\s)#[^\n]*/],
    ["string", /"[^"\n]*"|'[^'\n]*'/],
  ],
  script: [
    ["string", /<[^>\n]*>/],
    ["keyword", /\bOP_(?:IF|ELSE|ENDIF)\b/],
    ["function", /\bOP_\w+/],
  ],
};

function highlight(code, language) {
  const rules = GRAMMAR[language];
  if (!rules) return escapeHtml(code);
  const pattern = new RegExp(rules.map(([, r]) => `(${r.source})`).join("|"), "gm");
  let html = "";
  let last = 0;
  for (const match of code.matchAll(pattern)) {
    const kind = rules[match.slice(1).findIndex((group) => group !== undefined)][0];
    html += escapeHtml(code.slice(last, match.index));
    html += `<span class="${kind}">${escapeHtml(match[0])}</span>`;
    last = match.index + match[0].length;
  }
  return html + escapeHtml(code.slice(last));
}

const marked = new Marked({
  renderer: {
    code({ text, lang }) {
      const language = (lang ?? "").split(" ")[0] || "text";
      return `<pre class="code" data-language="${language}"><code>${highlight(text, language)}</code></pre>\n`;
    },
    heading({ tokens, depth }) {
      const html = this.parser.parseInline(tokens);
      return `<h${depth} id="${slugify(html)}">${html}</h${depth}>\n`;
    },
    table(token) {
      const row = (cells, tag) =>
        `<tr>${cells.map((c) => `<${tag}>${this.parser.parseInline(c.tokens)}</${tag}>`).join("")}</tr>`;
      const head = `<thead>${row(token.header, "th")}</thead>`;
      const body = `<tbody>${token.rows.map((r) => row(r, "td")).join("\n")}</tbody>`;
      return `<div class="table"><table>${head}\n${body}</table></div>\n`;
    },
  },
});

function navigation(current, prefix) {
  return Object.entries(SECTIONS)
    .map(([section, { title, index }]) => {
      const items = pages
        .filter((page) => page.section === section && page.slug !== "index")
        .map((page) => {
          const here = page.id === current ? ' aria-current="page"' : "";
          return `<li><a href="${prefix}${page.id}/"${here}>${escapeHtml(page.nav)}</a></li>`;
        });
      const here = section === current ? ' aria-current="page"' : "";
      const heading = index ? `<a href="${prefix}${section}/"${here}>${title}</a>` : title;
      return `<p>${heading}</p>\n<ul>\n${items.join("\n")}\n</ul>`;
    })
    .join("\n");
}

function structuredData(page) {
  const crumbs = [
    { name: "Bithoven docs", item: `${DOCS}/` },
    ...(page.section === "contracts" && page.slug !== "index"
      ? [{ name: "Contracts", item: `${DOCS}/contracts/` }]
      : []),
    { name: page.nav, item: page.url },
  ];
  return JSON.stringify([
    {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: page.title,
      description: page.description,
      url: page.url,
      image: `${DOCS}/assets/og.png`,
      inLanguage: "en",
      about: ["Bitcoin", "Bitcoin Script", "smart contracts"],
      author: { "@type": "Organization", name: "Bithoven Project", url: REPO },
      isPartOf: { "@type": "WebSite", name: "Bithoven documentation", url: `${DOCS}/` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((crumb, i) => ({ "@type": "ListItem", position: i + 1, ...crumb })),
    },
  ]).replaceAll("<", "\\u003c");
}

function renderPage(page) {
  const root = relative(page, "");
  const title = `${page.title} | Bithoven`;
  const description = escapeHtml(page.description);
  const body = marked.parse(expand(page, true));
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(title)}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${page.url}">
<link rel="alternate" type="text/markdown" href="${page.markdownUrl}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Bithoven Documentation">
<meta property="og:title" content="${escapeHtml(page.title)}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${page.url}">
<meta property="og:image" content="${DOCS}/assets/og.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="${root}assets/site.css">
<script type="application/ld+json">${structuredData(page)}</script>
</head>
<body>
<a class="skip" href="#content">Skip to content</a>
<header>
<button type="button" class="menu" aria-expanded="false" aria-controls="nav">Menu</button>
<a class="logo" href="${root}"><span aria-hidden="true">🎼</span> ₿ithoven</a>
<a class="ide" href="${IDE}">Online IDE</a>
<a href="${REPO}">GitHub</a>
</header>
<nav id="nav" aria-label="Documentation">
<p><a href="${root}">Developer guide</a></p>
${navigation(page.id, root)}
</nav>
<main id="content">
<h1>${marked.parseInline(page.title)}</h1>
${body}
<footer>
<p><a href="${root}${page.id}.md">This page as Markdown</a> · <a href="${REPO}/edit/main/docs/content/${page.section}/${page.slug}.md">Edit this page</a> · <a href="${REPO}/issues">Report a problem</a></p>
</footer>
</main>
<script>
const menu = document.querySelector(".menu");
menu.addEventListener("click", () => {
  const open = document.body.classList.toggle("nav-open");
  menu.setAttribute("aria-expanded", open);
});
for (const block of document.querySelectorAll("pre.code")) {
  const button = Object.assign(document.createElement("button"), { type: "button", textContent: "Copy" });
  button.addEventListener("click", async () => {
    await navigator.clipboard.writeText(block.querySelector("code").textContent);
    button.textContent = "Copied";
    setTimeout(() => (button.textContent = "Copy"), 1500);
  });
  block.append(button);
}
</script>
</body>
</html>
`;
}

// ---------------------------------------------------------------------------
// Parts of the guide (index.html) that list the pages and the contracts
// ---------------------------------------------------------------------------

function guidePages() {
  return Object.entries(SECTIONS)
    .map(([section, { title }]) => {
      const items = pages
        .filter((page) => page.section === section && page.slug !== "index")
        .map(
          (page) =>
            `          <li><a href="${page.id}/" class="block px-2 py-1 text-gray-700 rounded hover:bg-gray-100">${escapeHtml(page.nav)}</a></li>`,
        );
      return `        <p class="px-2 mt-6 mb-1 text-sm font-bold text-gray-900">${title}</p>
        <ul class="text-sm">
${items.join("\n")}
        </ul>`;
    })
    .join("\n");
}

function gallery() {
  const colors = { beginner: "green", intermediate: "yellow", advanced: "orange" };
  return [...byCategory]
    .map(([category, list]) => {
      const cards = list.map(
        (e) => `          <div class="border border-gray-200 rounded-lg p-4 bg-white hover:shadow-md transition-shadow">
            <h4 class="font-semibold text-gray-900 mb-1"><span class="mr-1" aria-hidden="true">${e.icon}</span>
              <a href="contracts/${e.page}/" class="hover:text-blue-600 hover:underline">${escapeHtml(e.title)}</a>
            </h4>
            <p class="text-sm text-gray-600 mb-2">${escapeHtml(e.summary)}</p>
            <p class="text-xs">
              <span class="bg-${colors[e.difficulty]}-100 text-gray-700 px-2 py-0.5 rounded mr-2">${e.difficulty}</span>
              <a href="${IDE}?example=${e.id}" class="text-blue-600 hover:underline">Try in IDE</a>
            </p>
          </div>`,
      );
      return `        <h3 class="text-xl font-bold text-gray-800 mt-8 mb-4">${category}</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
${cards.join("\n")}
        </div>`;
    })
    .join("\n");
}

// ---------------------------------------------------------------------------
// Files for AI tools
// ---------------------------------------------------------------------------

/** The Markdown copy of a page: same content, absolute links. */
function markdownCopy(page) {
  return `# ${page.title}\n\n${expand(page, false)}\n`;
}

function llmsTxt() {
  const list = (section) =>
    pages
      .filter((page) => page.section === section)
      .map((page) => `- [${page.title}](${page.markdownUrl}): ${page.description}`)
      .join("\n");
  return `# Bithoven

> Bithoven is an imperative programming language for Bitcoin smart contracts. It compiles to native Bitcoin Script for legacy (P2SH), SegWit (P2WSH) and taproot (P2TR) outputs, and rejects any contract with a spending path that does not need a valid signature.

Before you write Bithoven, read the language reference: it is short, complete, and lists the mistakes to avoid. Always compile what you write (\`npm install bithoven\`, \`cargo install bithoven\` or the web IDE at ${IDE}). The compiler names the line and the kind of error.

Everything below in one file: ${DOCS}/llms-full.txt

## Guides and reference

${list("guides")}

## Contracts

Complete contracts. Every spending path has been executed with Bitcoin Core's consensus code.

${list("contracts")}

## Optional

- [Developer guide](${DOCS}/): the long introduction, with the analysis pipeline and formal guarantees.
- [Source code](${REPO}): compiler, tests and examples.
- [Paper](https://arxiv.org/abs/2601.01436): formal syntax, semantics and proofs.
`;
}

function llmsFull() {
  const order = [...pages].sort((a, b) => {
    const rank = (p) => (p.id === "guides/language-reference" ? 0 : p.section === "guides" ? 1 : 2);
    return rank(a) - rank(b) || a.order - b.order;
  });
  const intro =
    "This file holds the whole Bithoven documentation as Markdown. Bithoven is an imperative language that compiles to Bitcoin Script. The language reference comes first.";
  return [intro, ...order.map((page) => `<!-- ${page.url} -->\n\n${markdownCopy(page).trim()}`)].join(
    "\n\n---\n\n",
  ) + "\n";
}

// ---------------------------------------------------------------------------
// Write everything
// ---------------------------------------------------------------------------

function write(name, content) {
  const file = path.join(DIST, name);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
}

fs.rmSync(DIST, { recursive: true, force: true });

let guide = read(HERE, "index.html");
for (const [marker, html] of [
  ["<!-- pages -->", guidePages()],
  ["<!-- gallery -->", gallery()],
]) {
  if (!guide.includes(marker)) throw new Error(`index.html has no ${marker}`);
  guide = guide.replace(marker, () => html.trim());
}
write("docs/index.html", guide);
fs.cpSync(path.join(HERE, "assets"), path.join(DIST, "docs/assets"), { recursive: true });

for (const page of pages) {
  write(`docs/${page.id}/index.html`, renderPage(page));
  write(`docs/${page.id}.md`, markdownCopy(page));
}
write("docs/llms.txt", llmsTxt());
write("docs/llms-full.txt", llmsFull());

const urls = [`${DOCS}/`, ...pages.map((page) => page.url)];
write(
  "docs/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${url}</loc></url>`).join("\n")}
</urlset>
`,
);

// The front page of the site leads to the docs.
write(
  "index.html",
  `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Bithoven: a language for Bitcoin smart contracts</title>
<link rel="canonical" href="${DOCS}/">
<meta http-equiv="refresh" content="0; url=docs/">
</head>
<body><p>The Bithoven documentation is at <a href="docs/">${DOCS}/</a>.</p></body>
</html>
`,
);
write("llms.txt", llmsTxt());

console.log(`${pages.length + 1} pages, ${examples.length} contracts -> ${path.relative(process.cwd(), DIST) || DIST}`);
