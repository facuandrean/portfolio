export function scrollSpy() {
    const sections = Array.from(document.querySelectorAll(".scroll-spy-section"));
    const navbarLinks = Array.from(document.querySelectorAll(".scroll-spy a"));

    if (sections.length === 0 || navbarLinks.length === 0) return;

    const linksById = new Map();
    for (const link of navbarLinks) {
        const href = link.getAttribute("href");
        if (href && href.startsWith("#")) {
            linksById.set(href.slice(1), link);
        }
    }

    const desktopMedia = window.matchMedia("(min-width: 1024px)");
    let currentActiveId = null;
    let isListening = false;
    let frameId = null;

    const setActiveLink = (activeId) => {
        if (activeId === currentActiveId) return;
        currentActiveId = activeId;

        for (const [id, link] of linksById) {
            const isActive = id === activeId;
            link.classList.toggle("active", isActive);
            if (isActive) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }
        }
    };

    const getActiveSectionId = () => {
        const atBottom =
            window.innerHeight + window.scrollY >=
            document.documentElement.scrollHeight - 2;

        if (atBottom) {
            return sections[sections.length - 1].id;
        }

        const activationOffset = window.innerHeight * 0.3;
        let activeId = sections[0].id;

        for (const section of sections) {
            if (section.getBoundingClientRect().top <= activationOffset) {
                activeId = section.id;
            }
        }

        return activeId;
    };

    const updateActiveSection = () => {
        frameId = null;
        setActiveLink(getActiveSectionId());
    };

    const scheduleUpdate = () => {
        if (frameId === null) {
            frameId = window.requestAnimationFrame(updateActiveSection);
        }
    };

    const syncListener = () => {
        if (desktopMedia.matches && !isListening) {
            window.addEventListener("scroll", scheduleUpdate, { passive: true });
            window.addEventListener("resize", scheduleUpdate, { passive: true });
            window.addEventListener("hashchange", scheduleUpdate);
            updateActiveSection();
            isListening = true;
        } else if (!desktopMedia.matches && isListening) {
            window.removeEventListener("scroll", scheduleUpdate);
            window.removeEventListener("resize", scheduleUpdate);
            window.removeEventListener("hashchange", scheduleUpdate);
            if (frameId !== null) {
                window.cancelAnimationFrame(frameId);
                frameId = null;
            }
            isListening = false;
        }
    };

    syncListener();
    desktopMedia.addEventListener("change", syncListener);
}
