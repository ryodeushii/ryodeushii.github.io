import { gsap } from "./motion";

type SignalOptions = {
	stage: HTMLElement;
	/** Lights layer n and its callout; 0 clears all. */
	setActive: (n: number) => void;
	/** Pointer-tilt parallax (desktop, fine pointer). */
	tilt: boolean;
};

const TYPE_STEP = 0.045;

/**
 * Runs the hero signal: a key press on L01 travels up the stack, gets captured on the L02 scope,
 * rides an L03 topic lane as a packet and ends as a typed L04 prompt. Adds idle plane drift and,
 * optionally, pointer tilt. Every tween targets wrapper elements the scroll scrub never touches.
 * Must be called inside a gsap context (matchMedia) so its tweens revert with it.
 * Returns a cleanup that restores the static composed frame.
 */
export function startSignal({
	stage,
	setActive,
	tilt,
}: SignalOptions): () => void {
	const one = (sel: string) => stage.querySelector(sel) as HTMLElement;
	const all = (sel: string) =>
		Array.from(stage.querySelectorAll<HTMLElement>(sel));

	const typedText = one(".typed-text");
	const text = typedText.textContent ?? "";
	typedText.replaceChildren(
		...Array.from(text, (c) => {
			const s = document.createElement("span");
			s.textContent = c;
			return s;
		}),
	);
	const chars = Array.from(typedText.children);
	const cursor = one(".cursor");
	cursor.style.setProperty("--n", String(chars.length));
	stage.classList.add("is-live");

	const planes = all(".plane");
	const links = all(".link").map((l) => ({
		hot: l.querySelector(".link-hot"),
		pulse: l.querySelector(".pulse"),
	}));
	const key = one(".key");
	const idle = one(".trace-idle");
	const cap = one(".trace-cap");
	const tp = one(".tp-ring");
	const run = one(".packet-run");
	const packet = one(".packet");
	const laneCount = one(".lane-n");
	let seq = 48211;

	gsap.set(chars, { opacity: 0 });

	const loop = gsap.timeline({
		repeat: -1,
		delay: 1.2,
		defaults: { ease: "power2.out" },
	});
	// Lights layer n and thins the planes above it so the signal stays visible through the stack.
	const beat = (n: number, at: number) =>
		loop.call(setActive, [n], at).to(
			planes,
			{
				opacity: (i: number) => (n && i + 1 > n ? 0.4 : 1),
				duration: 0.5,
				ease: "power1.inOut",
			},
			at,
		);
	// The pulse is 28% of the link's length, so yPercent 360 carries it past the far end at any gap.
	const zap = (i: number, at: number) =>
		loop
			.fromTo(
				links[i].hot,
				{ opacity: 0 },
				{ opacity: 0.85, duration: 0.15 },
				at,
			)
			.fromTo(
				links[i].pulse,
				{ yPercent: -100 },
				{ yPercent: 360, duration: 0.5, ease: "power1.in" },
				at,
			)
			.to(
				links[i].hot,
				{ opacity: 0, duration: 0.7, ease: "power1.out" },
				at + 0.5,
			);

	// Beat 1: the matrix scan reaches row 5 and the key under the link closes.
	beat(1, 0)
		.fromTo(
			one(".scan"),
			{ yPercent: 0, opacity: 0.9 },
			{
				yPercent: 500,
				duration: 0.55,
				ease: "steps(5)",
				immediateRender: false,
			},
			0,
		)
		.to(one(".scan"), { opacity: 0, duration: 0.25 }, 0.6)
		.fromTo(
			key,
			{ opacity: 0, scale: 0.5 },
			{ opacity: 1, scale: 1, duration: 0.35, ease: "back.out(2)" },
			0.5,
		);
	zap(0, 0.8);
	// Beat 2: the edge hits TP1 and the scope triggers on it.
	beat(2, 1.3)
		.to(key, { opacity: 0.45, duration: 0.6 }, 1.3)
		.fromTo(
			tp,
			{ opacity: 1, scale: 0.4 },
			{ opacity: 0, scale: 2.4, duration: 0.9, immediateRender: false },
			1.3,
		)
		.to(idle, { opacity: 0.15, duration: 0.3 }, 1.3)
		.fromTo(
			cap,
			{ opacity: 0, xPercent: 16 },
			{ opacity: 1, xPercent: 0, duration: 0.8, ease: "power3.out" },
			1.3,
		);
	zap(1, 2.2);
	// Beat 3: published on devices/+/events, the packet rides the lane back to its topic, under the
	// L04 prompt caret.
	beat(3, 2.7)
		.call(
			() => {
				seq += 1 + Math.floor(Math.random() * 7);
				laneCount.textContent = `seq ${seq}`;
			},
			[],
			2.7,
		)
		.fromTo(packet, { opacity: 0 }, { opacity: 1, duration: 0.15 }, 2.7)
		.fromTo(
			run,
			{ xPercent: 100 },
			{ xPercent: 0, duration: 1, ease: "power1.inOut" },
			2.7,
		)
		.to(packet, { opacity: 0, duration: 0.2 }, 3.7);
	zap(2, 3.6);
	// Beat 4: the agent picks it up; the prompt types and the cursor blinks.
	const typeAt = 4.1;
	const typeEnd = typeAt + chars.length * TYPE_STEP;
	beat(4, typeAt)
		.fromTo(
			cursor,
			{ opacity: 1, "--typed": 0 },
			{
				"--typed": chars.length,
				duration: chars.length * TYPE_STEP,
				ease: `steps(${chars.length})`,
				immediateRender: false,
			},
			typeAt - TYPE_STEP,
		)
		.to(chars, { opacity: 1, duration: 0, stagger: TYPE_STEP }, typeAt)
		.to(
			cursor,
			{ opacity: 0, duration: 0.01, repeat: 3, yoyo: true, repeatDelay: 0.3 },
			typeEnd + 0.1,
		);
	// Rest: everything settles back to the idle stack.
	beat(0, 6.7)
		.to(
			[key, cap, cursor, ...chars],
			{ opacity: 0, duration: 0.45, ease: "power1.inOut" },
			6.7,
		)
		.to(idle, { opacity: 1, duration: 0.45, ease: "power1.inOut" }, 6.7)
		.set({}, {}, 7.6);

	// Ambient drift: each plane breathes ±1.6px along its own normal, out of phase.
	const drift = gsap.timeline();
	for (const [i, d] of all(".drift").entries()) {
		drift.fromTo(
			d,
			{ z: -1.6 },
			{
				z: 1.6,
				duration: 3.4 + i * 0.55,
				ease: "sine.inOut",
				repeat: -1,
				yoyo: true,
			},
			i * 0.4,
		);
	}

	let inView = true;
	let userPaused = false;
	const sync = () => {
		const on = inView && !document.hidden && !userPaused;
		loop.paused(!on);
		drift.paused(!on);
	};
	const io = new IntersectionObserver(([e]) => {
		inView = e.isIntersecting;
		sync();
	});
	io.observe(stage);
	document.addEventListener("visibilitychange", sync);

	const toggle = one("[data-signal-toggle]") as HTMLButtonElement;
	const label = toggle.querySelector(".st-label") as HTMLElement;
	const onToggle = () => {
		userPaused = !userPaused;
		toggle.dataset.state = userPaused ? "paused" : "playing";
		label.textContent = userPaused ? "Play signal" : "Pause signal";
		sync();
	};
	toggle.hidden = false;
	toggle.addEventListener("click", onToggle);

	let offTilt = () => {};
	if (tilt) {
		const wrap = one("[data-tilt]");
		const rx = gsap.quickTo(wrap, "rotationX", {
			duration: 1.4,
			ease: "power3.out",
		});
		const ry = gsap.quickTo(wrap, "rotationY", {
			duration: 1.4,
			ease: "power3.out",
		});
		const clamp = gsap.utils.clamp(-1, 1);
		const onMove = (e: PointerEvent) => {
			if (!inView || e.pointerType !== "mouse") return;
			ry(clamp((e.clientX / innerWidth) * 2 - 1) * 4);
			rx(clamp((e.clientY / innerHeight) * 2 - 1) * -3);
		};
		const onLeave = () => {
			rx(0);
			ry(0);
		};
		addEventListener("pointermove", onMove, { passive: true });
		document.documentElement.addEventListener("pointerleave", onLeave);
		offTilt = () => {
			removeEventListener("pointermove", onMove);
			document.documentElement.removeEventListener("pointerleave", onLeave);
		};
	}

	return () => {
		io.disconnect();
		document.removeEventListener("visibilitychange", sync);
		toggle.removeEventListener("click", onToggle);
		toggle.hidden = true;
		offTilt();
		typedText.textContent = text;
		cursor.style.removeProperty("--n");
		stage.classList.remove("is-live");
		setActive(0);
	};
}
