import { spawnSync } from "node:child_process";
import { existsSync, readdirSync, statSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);
const testSuiDir = path.resolve(import.meta.dirname, "..");
const repoRoot = path.resolve(testSuiDir, "..");

function run(command, args, cwd) {
    const result = spawnSync(command, args, {
        cwd,
        stdio: "inherit",
        shell: process.platform === "win32"
    });
    if (result.error) {
        console.error(result.error);
        process.exit(1);
    }
    if (result.status !== 0) {
        process.exit(result.status ?? 1);
    }
}

function getLatestMtime(targetPath) {
    if (!existsSync(targetPath)) return 0;
    const stat = statSync(targetPath);
    if (!stat.isDirectory()) return stat.mtimeMs;

    let latest = stat.mtimeMs;
    for (const entry of readdirSync(targetPath, { withFileTypes: true })) {
        const entryPath = path.join(targetPath, entry.name);
        if (entry.name === "tailwind-candidates.txt") continue;
        latest = Math.max(latest, getLatestMtime(entryPath));
    }
    return latest;
}

function ensureRootDependencies() {
    const requiredPaths = [
        path.join(repoRoot, "node_modules", "clsx"),
        path.join(repoRoot, "node_modules", "tailwind-merge"),
        path.join(repoRoot, "node_modules", ".bin", process.platform === "win32" ? "tsc.cmd" : "tsc"),
        path.join(repoRoot, "node_modules", ".bin", process.platform === "win32" ? "tailwindcss.cmd" : "tailwindcss")
    ];

    if (requiredPaths.some((p) => !existsSync(p))) {
        console.log("[test-sui] Installing root supa-ui dependencies...");
        run("npm", ["install", "--include=dev", "--no-audit", "--no-fund"], repoRoot);
    }
}

function ensureSupaUiBuilt() {
    const outputs = [
        path.join(repoRoot, "dist", "index.js"),
        path.join(repoRoot, "dist", "index.d.ts"),
        path.join(repoRoot, "dist", "styles.css")
    ];

    const missingOutput = outputs.some((p) => !existsSync(p));
    let needsBuild = missingOutput;

    if (!needsBuild) {
        const oldestOutput = Math.min(...outputs.map((p) => statSync(p).mtimeMs));
        const newestInput = Math.max(
            getLatestMtime(path.join(repoRoot, "src")),
            getLatestMtime(path.join(repoRoot, "scripts")),
            getLatestMtime(path.join(repoRoot, "package.json")),
            getLatestMtime(path.join(repoRoot, "tsconfig.json")),
            getLatestMtime(path.join(repoRoot, "tsconfig.build.json"))
        );
        needsBuild = newestInput > oldestOutput;
    }

    if (needsBuild) {
        console.log("[test-sui] Building supa-ui library...");
        run("npm", ["run", "build:lib"], repoRoot);
    }
}

ensureRootDependencies();
ensureSupaUiBuilt();

const nextBin = require.resolve("next/dist/bin/next", { paths: [testSuiDir] });
run(process.execPath, [nextBin, "build"], testSuiDir);
