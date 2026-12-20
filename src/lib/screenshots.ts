import { getImage } from "astro:assets";
import type { ImageMetadata } from "astro";

export interface Screenshot {
	src: ImageMetadata;
	alt: string;
	caption: string;
}

/** The enlarged copy the lightbox (or, without JS, the plain link) opens. */
export function fullSize(src: ImageMetadata) {
	return getImage({ src, width: Math.min(src.width, 2560), format: "webp" });
}
