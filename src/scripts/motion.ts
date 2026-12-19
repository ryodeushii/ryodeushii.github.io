import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Registered once for every page script that imports this module.
gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };
