// One row per CSV: firmware, mean and nearest-rank p95 in milliseconds, build origin.
export const source =
	"https://github.com/ryodeushii/keyboard-latency-tester/tree/e98ccd3f01a8dcb5c7f88cc8d5f0851f06adb911/results/QMK";

export const stock = ["NuPhy 2.0.1", 9.4406, 17, "stock"] as const;
export const custom = ["1.1.1 · 5 ms", 1.4768, 2.07, "custom"] as const;

export const gem80Usb = [
	["NuPhy 1.1.4", 9.3465, 16.99, "stock"],
	stock,
	["1.1.0.2 · 3 ms", 8.7253, 16.91, "custom"],
	["1.1.0.2 · 5 ms", 8.7016, 16.99, "custom"],
	["1.1.1 · 3 ms", 1.5059, 2.16, "custom"],
	custom,
	["2.0.0 custom", 0.9543, 1.44, "custom"],
] as const;
