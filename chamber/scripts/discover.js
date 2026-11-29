import { discoverItems } from "../data/discover.mjs";

const VISIT_STORAGE_KEY = "amichiDiscoverLastVisit";
const MS_PER_DAY = 1000 * 60 * 60 * 24;

function renderVisitMessage() {
    const banner = document.getElementById("visit-banner");
    const messageEl = document.getElementById("visit-message");
    const closeBtn = document.getElementById("close-visit-banner");

    if (!banner || !messageEl) return;

    const now = Date.now();
    const lastVisitRaw = localStorage.getItem(VISIT_STORAGE_KEY);
    let message = "";

    if (!lastVisitRaw) {
        message = "Welcome! Let us know if you have any questions.";
    } else {
        const lastVisitTime = Number(lastVisitRaw);
        const elapsedMs = now - lastVisitTime;

        if (Number.isNaN(lastVisitTime) || elapsedMs < MS_PER_DAY) {
            message = "Back so soon! Awesome!";
        } else {
            const daysAgo = Math.floor(elapsedMs / MS_PER_DAY);
            const dayWord = daysAgo === 1 ? "day" : "days";
            message = `You last visited ${daysAgo} ${dayWord} ago.`;
        }
    }

    messageEl.textContent = message;
    localStorage.setItem(VISIT_STORAGE_KEY, String(now));

    if (closeBtn) {
        closeBtn.addEventListener("click", () => {
            banner.hidden = true;
        });
    }
}

document.addEventListener("DOMContentLoaded", () => {
    renderVisitMessage();

    const container = document.getElementById("discover-cards");
    if (!container) return;

    discoverItems.forEach((item) => {
        const card = document.createElement("article");
        card.className = "discover-card";

        const title = document.createElement("h2");
        title.className = "card-title";
        title.textContent = item.name;

        const figure = document.createElement("figure");
        figure.className = "card-figure";
        const img = document.createElement("img");
        img.src = item.image;
        img.alt = item.alt;
        img.width = 300;
        img.height = 200;
        img.loading = "lazy";
        figure.appendChild(img);

        const address = document.createElement("address");
        address.className = "card-address";
        address.textContent = item.address;

        const description = document.createElement("p");
        description.className = "card-desc";
        description.textContent = item.description;

        const button = document.createElement("button");
        button.type = "button";
        button.className = "learn-more-btn card-action";
        button.textContent = "learn more";
        button.addEventListener("click", () => {
            alert(`${item.name}\n\nAddress: ${item.address}\n\n${item.description}`);
        });

        card.append(title, figure, address, description, button);
        container.appendChild(card);
    });
});