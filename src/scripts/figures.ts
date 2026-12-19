/* Project figures: data graphics computed from math and seeded PRNGs, drawn on canvas.
   Every canvas is decorative (aria-hidden); its caption is real text in the page. */

const C = {
	bg: "#0D0C0B",
	surface: "#161514",
	raised: "#1C1B19",
	border: "#292623",
	text: "#EEE8DE",
	muted: "#A49C90",
	faint: "#8A8276",
	dim: "#4a443d",
	grid: "#3a3631",
	accent: "#6CCFE0",
	accentSoft: "rgba(108, 207, 224, 0.14)",
};
const MONO = '"Geist Mono Variable", ui-monospace, monospace';

type Draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => void;

function lcg(seed: number) {
	let s = seed >>> 0;
	return () => {
		s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
		return s / 4294967296;
	};
}

function roundRect(
	ctx: CanvasRenderingContext2D,
	x: number,
	y: number,
	w: number,
	h: number,
	r: number,
) {
	ctx.beginPath();
	ctx.roundRect(x, y, w, h, r);
}

const KEY_ROWS: [string, number][][] = [
	[
		["Esc", 1],
		["F1", 1],
		["F2", 1],
		["F3", 1],
		["F4", 1],
		["F5", 1],
		["F6", 1],
		["F7", 1],
		["F8", 1],
		["F9", 1],
		["F10", 1],
		["F11", 1],
		["F12", 1],
		["Prt", 1],
		["Ins", 1],
		["Del", 1],
	],
	[
		["`", 1],
		["1", 1],
		["2", 1],
		["3", 1],
		["4", 1],
		["5", 1],
		["6", 1],
		["7", 1],
		["8", 1],
		["9", 1],
		["0", 1],
		["-", 1],
		["=", 1],
		["Bksp", 2],
		["Home", 1],
	],
	[
		["Tab", 1.5],
		["Q", 1],
		["W", 1],
		["E", 1],
		["R", 1],
		["T", 1],
		["Y", 1],
		["U", 1],
		["I", 1],
		["O", 1],
		["P", 1],
		["[", 1],
		["]", 1],
		["\\", 1.5],
		["PgUp", 1],
	],
	[
		["Caps", 1.75],
		["A", 1],
		["S", 1],
		["D", 1],
		["F", 1],
		["G", 1],
		["H", 1],
		["J", 1],
		["K", 1],
		["L", 1],
		[";", 1],
		["'", 1],
		["Enter", 2.25],
		["PgDn", 1],
	],
	[
		["Shift", 2.25],
		["Z", 1],
		["X", 1],
		["C", 1],
		["V", 1],
		["B", 1],
		["N", 1],
		["M", 1],
		[",", 1],
		[".", 1],
		["/", 1],
		["Shift", 1.75],
		["↑", 1],
		["End", 1],
	],
	[
		["Ctrl", 1.25],
		["Opt", 1.25],
		["Cmd", 1.25],
		["", 6.25],
		["Cmd", 1],
		["Fn", 1],
		["Ctrl", 1],
		["←", 1],
		["↓", 1],
		["→", 1],
	],
];
const FN_LAYER: Record<string, true> = Object.fromEntries(
	[
		"F1",
		"F2",
		"F3",
		"F4",
		"F5",
		"F6",
		"F7",
		"F8",
		"F9",
		"F10",
		"F11",
		"F12",
		"Fn",
	].map((k) => [k, true]),
);

// Layer 0 shows legends; layer 1 marks the Fn-held keys and draws the rest as transparent (▽).
function drawBoard(
	ctx: CanvasRenderingContext2D,
	ox: number,
	oy: number,
	u: number,
	layer: 0 | 1,
) {
	const gapU = 0.12;
	const fs = Math.max(8, Math.round(u * 0.25));
	ctx.font = `400 ${fs}px ${MONO}`;
	ctx.textBaseline = "top";
	KEY_ROWS.forEach((row, ri) => {
		let x = 0;
		const y = oy + ri * u + (ri > 0 ? u * 0.25 : 0);
		for (const [label, size] of row) {
			const kx = ox + x * u + (u * gapU) / 2;
			const ky = y + (u * gapU) / 2;
			const kw = size * u - u * gapU;
			const kh = u - u * gapU;
			const on = layer === 1 && FN_LAYER[label] === true;
			roundRect(ctx, kx, ky, kw, kh, Math.max(2, u * 0.12));
			ctx.fillStyle = on ? C.accentSoft : C.surface;
			ctx.fill();
			ctx.lineWidth = 1;
			ctx.strokeStyle = on ? C.accent : C.border;
			ctx.stroke();
			const text = layer === 0 || on ? label : size === 1 ? "▽" : "";
			if (text && u >= 22) {
				ctx.fillStyle = on ? C.accent : layer === 0 ? C.muted : C.dim;
				ctx.fillText(text, kx + u * 0.14, ky + u * 0.13);
			}
			x += size;
		}
	});
}

const drawKeymap: Draw = (ctx, w, h) => {
	const units = 16;
	const boardH = 6.25;
	const two = h > w * 0.75;
	const labelH = 22;
	const u = two
		? Math.min((w - 40) / units, (h - 48 - labelH * 2 - 24) / (boardH * 2))
		: Math.min((w - 32) / units, (h - 40) / 6.4);
	const ox = (w - u * units) / 2;
	if (!two) {
		drawBoard(ctx, ox, (h - u * boardH) / 2 - 4, u, 1);
		return;
	}
	const block = labelH + u * boardH;
	const oy = (h - 24 - (block * 2 + 24)) / 2;
	for (const layer of [0, 1] as const) {
		const y = oy + layer * (block + 24);
		ctx.font = `400 10px ${MONO}`;
		ctx.textBaseline = "top";
		ctx.fillStyle = layer ? C.accent : C.faint;
		ctx.fillText(layer ? "layer 1 · Fn held" : "layer 0 · base", ox, y);
		drawBoard(ctx, ox, y + labelH, u, layer);
	}
};

const square = (t: number, k: number) => {
	let s = 0;
	for (let n = 1; n <= k * 2; n += 2) s += Math.sin(2 * Math.PI * n * t) / n;
	return (4 / Math.PI) * s;
};

const drawScope: Draw = (ctx, w, h) => {
	const pad = 16;
	const sh = Math.round((h - pad * 2) * 0.66);
	const sx = pad;
	const sy = pad;
	const sw = w - pad * 2;
	ctx.lineWidth = 1;
	for (let i = 0; i <= 10; i++) {
		const x = Math.round(sx + (sw * i) / 10) + 0.5;
		ctx.strokeStyle = i === 5 ? C.grid : C.border;
		ctx.beginPath();
		ctx.moveTo(x, sy);
		ctx.lineTo(x, sy + sh);
		ctx.stroke();
	}
	for (let j = 0; j <= 8; j++) {
		const y = Math.round(sy + (sh * j) / 8) + 0.5;
		ctx.strokeStyle = j === 4 ? C.grid : C.border;
		ctx.beginPath();
		ctx.moveTo(sx, y);
		ctx.lineTo(sx + sw, y);
		ctx.stroke();
	}
	const div = sh / 8;
	const cyc = 2.5;
	const trace = (color: string, width: number, f: (t: number) => number) => {
		ctx.strokeStyle = color;
		ctx.lineWidth = width;
		ctx.beginPath();
		for (let px = 0; px <= sw; px++) {
			const y = f((px / sw) * cyc);
			if (px) ctx.lineTo(sx + px, y);
			else ctx.moveTo(sx + px, y);
		}
		ctx.stroke();
	};
	// CH1 sine, CH2 Fourier square with 10 odd harmonics (Gibbs ringing visible).
	trace(
		C.accent,
		1.4,
		(t) => sy + div * 2.2 - Math.sin(2 * Math.PI * t) * div * 1.4,
	);
	trace(C.muted, 1.2, (t) => sy + div * 5.7 - square(t, 10) * div * 1.1);
	const ty = sy + div * 2.2;
	ctx.fillStyle = C.accent;
	ctx.beginPath();
	ctx.moveTo(sx + sw, ty);
	ctx.lineTo(sx + sw - 7, ty - 5);
	ctx.lineTo(sx + sw - 7, ty + 5);
	ctx.fill();
	ctx.font = `400 10px ${MONO}`;
	ctx.textBaseline = "top";
	const label = (t: string, x: number, y: number, color: string) => {
		ctx.clearRect(x - 3, y - 2, ctx.measureText(t).width + 6, 14);
		ctx.fillStyle = color;
		ctx.fillText(t, x, y);
	};
	label("CH1 sin", sx + 6, sy + 6, C.accent);
	label("CH2 Σ sin(nωt)/n, n odd ≤ 19", sx + 6, sy + div * 4 + 6, C.muted);
	ctx.fillStyle = C.accent;
	ctx.fillText("T", sx + sw - 18, ty - 16);
	// DFT of the square wave (N = 256, 8 cycles).
	const N = 256;
	const bins = N / 2;
	const mag = new Float32Array(bins);
	const x = new Float32Array(N);
	for (let i = 0; i < N; i++) x[i] = square((i / N) * 8, 10);
	for (let k = 0; k < bins; k++) {
		let re = 0;
		let im = 0;
		for (let i = 0; i < N; i++) {
			const a = (-2 * Math.PI * k * i) / N;
			re += x[i] * Math.cos(a);
			im += x[i] * Math.sin(a);
		}
		mag[k] = 20 * Math.log10(Math.hypot(re, im) / N + 1e-4);
	}
	const fy = sy + sh + 22;
	const fh = h - fy - pad - 14;
	const shown = 96;
	ctx.strokeStyle = C.border;
	ctx.beginPath();
	ctx.moveTo(sx, fy + fh + 0.5);
	ctx.lineTo(sx + sw, fy + fh + 0.5);
	ctx.stroke();
	const bw = sw / shown;
	for (let k = 1; k < shown; k++) {
		const v = Math.max(0, (mag[k] + 80) / 80);
		const bh = v * fh;
		ctx.fillStyle = v > 0.5 ? C.muted : C.grid;
		ctx.fillRect(sx + k * bw, fy + fh - bh, Math.max(1, bw - 1.5), bh);
	}
	ctx.fillStyle = C.faint;
	ctx.fillText("|X(k)| dB · DFT N=256", sx, fy - 14);
};

const drawMeters: Draw = (ctx, w, h) => {
	const pad = 18;
	ctx.strokeStyle = C.border;
	ctx.lineWidth = 1;
	ctx.strokeRect(pad + 0.5, pad + 0.5, w - pad * 2 - 1, h - pad * 2 - 1);
	ctx.font = `400 10px ${MONO}`;
	ctx.textBaseline = "middle";
	ctx.clearRect(pad + 12, pad - 6, ctx.measureText(" levels ").width + 4, 12);
	ctx.fillStyle = C.muted;
	ctx.fillText(" levels ", pad + 14, pad);
	const ch = 8;
	const N = 2048;
	const left = pad + 44;
	const right = w - pad - 16;
	const top = pad + 26;
	const bottom = h - pad - 30;
	const colW = (right - left) / ch;
	const rnd = lcg(7);
	const dbToY = (db: number) => top + ((0 - db) / 60) * (bottom - top);
	ctx.textAlign = "right";
	for (let db = 0; db >= -60; db -= 12) {
		const y = Math.round(dbToY(db)) + 0.5;
		ctx.fillStyle = C.faint;
		ctx.fillText(String(db), left - 10, y);
		ctx.strokeStyle = C.border;
		ctx.beginPath();
		ctx.moveTo(left - 4, y);
		ctx.lineTo(right, y);
		ctx.stroke();
	}
	ctx.textAlign = "center";
	for (let c = 0; c < ch; c++) {
		const a1 = 0.02 + rnd() * 0.6;
		const a2 = rnd() * 0.25;
		const f1 = 3 + rnd() * 40;
		const f2 = 50 + rnd() * 200;
		let sum = 0;
		let peak = 0;
		for (let i = 0; i < N; i++) {
			const t = i / N;
			const v =
				a1 * Math.sin(2 * Math.PI * f1 * t) +
				a2 * Math.sin(2 * Math.PI * f2 * t + c);
			sum += v * v;
			peak = Math.max(peak, Math.abs(v));
		}
		const rmsDb = Math.max(-60, 20 * Math.log10(Math.sqrt(sum / N)));
		const peakDb = Math.max(-60, 20 * Math.log10(peak));
		const x = left + c * colW + colW * 0.28;
		const bw = colW * 0.44;
		for (let s = 0; s < 30; s++) {
			const dbS = -60 + (s + 0.5) * 2;
			const y0 = dbToY(-60 + (s + 1) * 2) + 1;
			const y1 = dbToY(-60 + s * 2);
			ctx.fillStyle =
				dbS <= rmsDb ? (dbS > -6 ? C.accent : C.muted) : C.surface;
			ctx.fillRect(x, y0, bw, Math.max(1, y1 - y0 - 1.5));
		}
		const py = Math.round(dbToY(peakDb)) + 0.5;
		ctx.strokeStyle = C.text;
		ctx.beginPath();
		ctx.moveTo(x - 2, py);
		ctx.lineTo(x + bw + 2, py);
		ctx.stroke();
		ctx.fillStyle = C.faint;
		ctx.fillText(String(c + 1), x + bw / 2, bottom + 14);
	}
	ctx.textAlign = "left";
};

const drawHex: Draw = (ctx, w, h) => {
	const cols = w < 420 ? 8 : 16;
	const chars = 8 + 2 + cols * 3 + 2 + cols;
	ctx.font = `400 10px ${MONO}`;
	const fs = Math.min(
		11.5,
		(10 * (w - 28)) / (ctx.measureText("0").width * chars),
	);
	ctx.font = `400 ${fs}px ${MONO}`;
	ctx.textBaseline = "top";
	const lh = fs * 1.75;
	const cw = ctx.measureText("0").width;
	const rows = Math.floor((h - 28) / lh);
	const head = Array.from(
		new TextEncoder().encode("Z790 AORUS MASTER X\0PROFILE\0"),
	);
	const rnd = lcg(0x790);
	const bytes: number[] = [];
	for (let i = 0; i < rows * cols; i++) {
		bytes.push(
			i < head.length ? head[i] : rnd() < 0.35 ? 0 : Math.floor(rnd() * 256),
		);
	}
	const hex = (n: number, l: number) =>
		n.toString(16).toUpperCase().padStart(l, "0");
	const selStart = cols * 3 + 4;
	const selEnd = cols * 4 + (cols === 16 ? 11 : 3);
	const x0 = Math.max(12, (w - chars * cw) / 2);
	const y0 = 16;
	for (let r = 0; r < rows; r++) {
		const y = y0 + r * lh;
		ctx.fillStyle = C.faint;
		ctx.fillText(hex(0x2a00 + r * cols, 8), x0, y);
		for (let c = 0; c < cols; c++) {
			const i = r * cols + c;
			const b = bytes[i];
			const bx = x0 + (10 + c * 3) * cw;
			const ax = x0 + (10 + cols * 3 + 2 + c) * cw;
			const sel = i >= selStart && i <= selEnd;
			const printable = b >= 0x20 && b < 0x7f;
			if (sel) {
				ctx.fillStyle = C.accentSoft;
				ctx.fillRect(bx - cw * 0.5, y - 2, cw * 3, lh - 2);
				ctx.fillRect(ax, y - 2, cw, lh - 2);
			}
			ctx.fillStyle = sel ? C.accent : b === 0 ? C.dim : C.muted;
			ctx.fillText(hex(b, 2), bx, y);
			ctx.fillStyle = sel ? C.accent : printable ? C.text : C.dim;
			ctx.fillText(printable ? String.fromCharCode(b) : ".", ax, y);
		}
	}
};

const drawFlags: Draw = (ctx, w, h) => {
	const cols = w < 420 ? 20 : 28;
	const rows = w < 420 ? 7 : 12;
	const cell = Math.min((w - 48) / cols, (h - 56) / rows);
	const x0 = (w - cell * cols) / 2;
	const y0 = (h - cell * rows) / 2 - 6;
	const rnd = lcg(2019);
	const selRow = Math.floor(rows / 2) - 1;
	ctx.font = `400 10px ${MONO}`;
	ctx.textBaseline = "middle";
	for (let r = 0; r < rows; r++) {
		for (let c = 0; c < cols; c++) {
			const set = rnd() < 0.42 + (r / rows) * 0.3;
			const inSel = r === selRow;
			ctx.fillStyle = set
				? inSel
					? C.accent
					: C.muted
				: inSel
					? C.accentSoft
					: C.surface;
			ctx.globalAlpha = set && !inSel ? 0.55 : 1;
			ctx.fillRect(
				x0 + c * cell + 1.5,
				y0 + r * cell + 1.5,
				cell - 3,
				cell - 3,
			);
			ctx.globalAlpha = 1;
		}
	}
	ctx.strokeStyle = C.accent;
	ctx.lineWidth = 1;
	ctx.strokeRect(x0 - 3.5, y0 + selRow * cell - 2.5, cell * cols + 7, cell + 5);
	ctx.fillStyle = C.faint;
	ctx.fillText(
		`group ${String(selRow).padStart(2, "0")} · bits 0–${cols - 1}`,
		x0,
		y0 + rows * cell + 16,
	);
};

const FIGS: Record<string, Draw> = {
	keymap: drawKeymap,
	scope: drawScope,
	meters: drawMeters,
	hex: drawHex,
	flags: drawFlags,
};

function draw(canvas: HTMLCanvasElement) {
	const fig = FIGS[canvas.dataset.fig ?? ""];
	const w = Math.round(canvas.clientWidth);
	const h = Math.round(canvas.clientHeight);
	if (!fig || !w || !h) return;
	const dpr = Math.min(2, window.devicePixelRatio || 1);
	canvas.width = w * dpr;
	canvas.height = h * dpr;
	const ctx = canvas.getContext("2d");
	if (!ctx) return;
	ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
	ctx.clearRect(0, 0, w, h);
	fig(ctx, w, h);
}

// One observer redraws a figure whenever its box changes, including first layout and display toggles.
const ro = new ResizeObserver((entries) => {
	for (const e of entries) draw(e.target as HTMLCanvasElement);
});

/** Draws every `canvas[data-fig]` under `root` and keeps it sized. Call after `document.fonts.ready` for the mono labels. */
export function mountFigures(root: ParentNode = document) {
	for (const canvas of root.querySelectorAll<HTMLCanvasElement>(
		"canvas[data-fig]",
	))
		ro.observe(canvas);
}
