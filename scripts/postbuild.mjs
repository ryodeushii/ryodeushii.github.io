// Runs after `astro build` with headless Chrome against `astro preview`:
// - prints /cv/ to dist/cv/evgeny-kapusta-cv.pdf;
// - rasterizes each dist/og/<id>.svg social card to dist/og/<id>.png (social sites reject SVG).
// Any failure exits non-zero so the build fails instead of shipping stale or missing files.
import { spawn, spawnSync } from "node:child_process";
import { existsSync, readdirSync, statSync } from "node:fs";
import { createServer } from "node:net";
import { resolve } from "node:path";
import { setTimeout as sleep } from "node:timers/promises";

const OUT = resolve("dist/cv/evgeny-kapusta-cv.pdf");
const OG_DIR = resolve("dist/og");
const CANDIDATES = ["google-chrome-stable", "google-chrome", "chromium"];

function findChrome() {
	if (process.env.CHROME_BIN) return process.env.CHROME_BIN;
	for (const name of CANDIDATES) {
		const r = spawnSync("which", [name], { encoding: "utf8" });
		if (r.status === 0 && r.stdout.trim()) return r.stdout.trim();
	}
	throw new Error(
		`No Chrome found: set CHROME_BIN or install one of ${CANDIDATES.join(", ")}`,
	);
}

function freePort() {
	return new Promise((ok, fail) => {
		const srv = createServer();
		srv.once("error", fail);
		srv.listen(0, "127.0.0.1", () => {
			const { port } = srv.address();
			srv.close(() => ok(port));
		});
	});
}

async function waitFor(url, server, timeoutMs = 30_000) {
	const deadline = Date.now() + timeoutMs;
	while (Date.now() < deadline) {
		if (server.exitCode !== null)
			throw new Error(
				`astro preview exited early with code ${server.exitCode}`,
			);
		try {
			const res = await fetch(url);
			if (res.ok) return;
		} catch {
			// not listening yet
		}
		await sleep(250);
	}
	throw new Error(
		`astro preview did not answer ${url} within ${timeoutMs / 1000}s`,
	);
}

function run(cmd, args) {
	return new Promise((ok, fail) => {
		const child = spawn(cmd, args, { stdio: ["ignore", "inherit", "inherit"] });
		child.once("error", fail);
		child.once("exit", (code, signal) =>
			code === 0
				? ok()
				: fail(new Error(`${cmd} exited with ${signal ?? `code ${code}`}`)),
		);
	});
}

const chrome = findChrome();
const port = await freePort();
// 127.0.0.1 rather than localhost: avoids an IPv6-first resolution the server is not bound to.
const origin = `http://127.0.0.1:${port}`;
const url = `${origin}/cv/`;
const server = spawn(
	process.execPath,
	// --ignore-lock keeps the server in the foreground (Astro backgrounds it when it detects a coding
	// agent) and independent of any preview server the developer already has running.
	[
		"node_modules/astro/bin/astro.mjs",
		"preview",
		"--ignore-lock",
		"--port",
		String(port),
		"--host",
		"127.0.0.1",
	],
	{ stdio: ["ignore", "ignore", "inherit"] },
);

try {
	await waitFor(url, server);
	await run(chrome, [
		"--headless",
		"--disable-gpu",
		"--no-sandbox",
		"--no-pdf-header-footer",
		"--run-all-compositor-stages-before-draw",
		"--virtual-time-budget=10000",
		`--print-to-pdf=${OUT}`,
		url,
	]);
	if (!existsSync(OUT) || statSync(OUT).size < 10_000)
		throw new Error(`PDF missing or empty: ${OUT}`);
	console.log(
		`postbuild: wrote ${OUT} (${Math.round(statSync(OUT).size / 1024)} KiB)`,
	);

	const cards = existsSync(OG_DIR)
		? readdirSync(OG_DIR).filter((f) => f.endsWith(".svg"))
		: [];
	for (const card of cards) {
		const png = resolve(OG_DIR, card.replace(/\.svg$/, ".png"));
		await run(chrome, [
			"--headless",
			"--disable-gpu",
			"--no-sandbox",
			"--hide-scrollbars",
			"--window-size=1200,630",
			"--virtual-time-budget=5000",
			`--screenshot=${png}`,
			`${origin}/og/${card}`,
		]);
		if (!existsSync(png) || statSync(png).size < 5_000)
			throw new Error(`Social card missing or empty: ${png}`);
	}
	console.log(`postbuild: rendered ${cards.length} social card(s)`);
} catch (err) {
	console.error(`postbuild: ${err instanceof Error ? err.message : err}`);
	process.exitCode = 1;
} finally {
	server.kill("SIGTERM");
}
