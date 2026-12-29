import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const candidates = new Set();

const SKIP_PATTERN = /^(?:https?:|\.\.?\/|\/|[#@]|toastly:|data-sui|aria-|role=)/;
const CLASS_TOKEN_PATTERN = /^[a-z0-9![\]()_./:+,&>=*%#-]+$/i;

function addToken(raw) {
    const token = raw.replace(/^[,;]+|[,;]+$/g, "");
    if (!token || token.length < 2) return;
    if (SKIP_PATTERN.test(token)) return;
    if (/^\d+(?:\.\d+)?(?:px|rem|em|vh|vw|ms|s|%)$/i.test(token)) return;
    if (/^[a-z_$][a-z0-9_$]*(?:\.[a-z_$][a-z0-9_$]*)+$/i.test(token)) return;
    if (!CLASS_TOKEN_PATTERN.test(token)) return;
    // Skip plain file paths or identifiers without Tailwind syntax
    if (token.includes("/") && !token.includes(":") && !/^(?:w|h|min-w|max-w|min-h|max-h|size|bg|text|border|ring|fill|stroke|from|via|to|top|left|right|bottom|inset|translate|gap|p|px|py|m|mx|my|basis|outline)-/.test(token) && !/^[a-z-]+\/\d+$/i.test(token)) return;

    candidates.add(token.startsWith("sui:") ? token : `sui:${token}`);
}

async function scan(directory) {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
        const path = join(directory, entry.name);

        if (entry.isDirectory()) {
            await scan(path);
            continue;
        }

        if (!/\.(tsx?|jsx?)$/.test(entry.name) || entry.name.endsWith(".d.ts") || entry.name === "icons.ts") continue;

        const source = await readFile(path, "utf8");
        // Strip import/export module specifiers and inline SVG path data so they are never treated as CSS candidates
        const cleaned = source
            .replace(/^\s*(?:import|export)\s+.*?\s+from\s+["'][^"']+["'];?/gm, "")
            .replace(/\bd=["'][^"']*["']/g, "");
        const strings = cleaned.match(/(["'`])(?:\\.|(?!\1)[\s\S])*?\1/g) ?? [];

        for (const value of strings) {
            const content = value.slice(1, -1).replace(/\$\{[^}]*\}/g, " ").replace(/\\[\\'"`]/g, " ");
            for (const token of content.split(/\s+/)) {
                addToken(token);
            }
        }
    }
}

await scan(new URL("../src/", import.meta.url).pathname);
await writeFile(new URL("../src/tailwind-candidates.txt", import.meta.url), [...candidates].sort().join("\n"));
console.log(`Generated ${candidates.size} isolated Tailwind candidates.`);
