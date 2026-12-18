export function radialBackground() {
    const radialEl = document.querySelector(".radial-background-desktop");
    if (!radialEl) return;

    const desktopMedia = window.matchMedia("(min-width: 1024px)");
    const reducedMotionMedia = window.matchMedia("(prefers-reduced-motion: reduce)");

    let isListening = false;
    let frameId = null;
    let pointerX = 0;
    let pointerY = 0;

    const updateGradient = () => {
        frameId = null;
        radialEl.style.background = `radial-gradient(400px at ${pointerX}px ${pointerY}px, rgba(29, 78, 216, 0.15), transparent 80%)`;
    };

    const handleMouseMove = (event) => {
        pointerX = event.clientX;
        pointerY = event.clientY;
        if (frameId === null) {
            frameId = window.requestAnimationFrame(updateGradient);
        }
    };

    const syncListener = () => {
        const shouldEnable = desktopMedia.matches && !reducedMotionMedia.matches;

        if (shouldEnable && !isListening) {
            document.addEventListener("mousemove", handleMouseMove, { passive: true });
            isListening = true;
        } else if (!shouldEnable && isListening) {
            document.removeEventListener("mousemove", handleMouseMove);
            if (frameId !== null) {
                window.cancelAnimationFrame(frameId);
                frameId = null;
            }
            radialEl.style.background = "";
            isListening = false;
        }
    };

    syncListener();
    desktopMedia.addEventListener("change", syncListener);
    reducedMotionMedia.addEventListener("change", syncListener);
}