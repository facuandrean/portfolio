import { radialBackground } from "./radial-background.js";
import { scrollSpy } from "./scroll-spy.js";

const init = () => {
    scrollSpy();
    radialBackground();
};

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
} else {
    init();
}
