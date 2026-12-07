import { getSavedFilter, setSavedFilter, getSavedIds, toggleSavedId } from "./storage.js";
import { openItemModal } from "./modal.js";

function filterItems(items, activeFilter, savedIds) {
    if (activeFilter === "all") {
        return items;
    }
    if (activeFilter === "saved") {
        return items.filter((item) => savedIds.includes(item.id));
    }
    return items.filter((item) => item.category === activeFilter);
}

function buildCardMarkup(item, isSaved) {
    const selarActionMarkup = item.selarUrl
        ? `<a href="${item.selarUrl}" target="_blank" rel="noopener noreferrer" class="action-link action-link-secondary">Get on Selar</a>`
        : "";

    return `
        <article class="resource-item" data-id="${item.id}">
            <img
                src="${item.image}"
                alt="${item.alt}"
                class="resource-thumb"
                width="360"
                height="225"
                loading="lazy"
            >
            <div>
                <p class="resource-meta">${item.category} &bull; ${item.format}</p>
                <h3>${item.title}</h3>
                <p class="resource-meta">Theme: ${item.theme} &bull; ${item.channelOrAccess}</p>
                <p class="resource-summary">${item.summary}</p>
            </div>
            <div class="item-actions">
                <button type="button" class="action-link action-link-primary details-button" data-id="${item.id}">
                    Details
                </button>
                ${selarActionMarkup}
                <button
                    type="button"
                    class="action-link action-link-outline save-button"
                    data-id="${item.id}"
                    aria-pressed="${String(isSaved)}"
                >
                    ${isSaved ? "Saved" : "Save"}
                </button>
            </div>
        </article>
    `;
}

export function renderCatalog({ items, gridSelector, statusSelector, limit = null, persistFilter = true }) {
    const gridEl = document.querySelector(gridSelector);
    const statusEl = document.querySelector(statusSelector);

    if (!gridEl) {
        return;
    }

    let activeFilter = persistFilter ? getSavedFilter("all") : "all";
    let savedIds = getSavedIds();

    const filterButtons = document.querySelectorAll(".filter-chip[data-filter]");

    const syncFilterButtons = () => {
        filterButtons.forEach((btn) => {
            const isSelected = btn.dataset.filter === activeFilter;
            btn.setAttribute("aria-pressed", String(isSelected));
        });
    };

    const draw = () => {
        savedIds = getSavedIds();
        const filtered = filterItems(items, activeFilter, savedIds);
        const visibleItems = typeof limit === "number" ? filtered.slice(0, limit) : filtered;

        syncFilterButtons();

        if (statusEl) {
            statusEl.textContent = `Showing ${visibleItems.length} of ${filtered.length} matching items (${savedIds.length} saved locally).`;
        }

        if (visibleItems.length === 0) {
            gridEl.innerHTML = `<p>No items match the "${activeFilter}" filter yet.</p>`;
            return;
        }

        gridEl.innerHTML = visibleItems
            .map((item) => buildCardMarkup(item, savedIds.includes(item.id)))
            .join("");
    };

    filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            activeFilter = btn.dataset.filter;
            if (persistFilter) {
                setSavedFilter(activeFilter);
            }
            draw();
        });
    });

    gridEl.addEventListener("click", (event) => {
        const detailsBtn = event.target.closest(".details-button");
        if (detailsBtn) {
            const item = items.find((entry) => entry.id === detailsBtn.dataset.id);
            if (item) {
                openItemModal(
                    item,
                    getSavedIds().includes(item.id),
                    (id) => {
                        const updated = toggleSavedId(id);
                        draw();
                        return updated.includes(id);
                    },
                    detailsBtn
                );
            }
            return;
        }

        const saveBtn = event.target.closest(".save-button");
        if (saveBtn) {
            toggleSavedId(saveBtn.dataset.id);
            draw();
        }
    });

    draw();
}