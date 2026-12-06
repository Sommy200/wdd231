export function initNavigation() {
    const toggleBtn = document.querySelector("#menu-toggle");
    const navEl = document.querySelector("#primary-nav");
    const currentPage = document.body.dataset.page;

    if (toggleBtn && navEl) {
        toggleBtn.addEventListener("click", () => {
            const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
            const nextState = !isExpanded;
            toggleBtn.setAttribute("aria-expanded", String(nextState));
            navEl.classList.toggle("is-open", nextState);
        });
    }

    const navLinks = document.querySelectorAll(".primary-nav a[data-nav]");
    navLinks.forEach((link) => {
        const isCurrent = link.dataset.nav === currentPage;
        link.classList.toggle("is-current", isCurrent);
        if (isCurrent) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

export function initFooterMeta() {
    const yearEl = document.querySelector("#copyright-year");
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }

    const modifiedEl = document.querySelector("#last-modified");
    if (modifiedEl && document.lastModified) {
        modifiedEl.textContent = `Last Modified: ${document.lastModified}`;
    }
}