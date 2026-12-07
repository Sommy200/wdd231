let lastTriggerElement = null;

export function initModal() {
    const dialog = document.querySelector("#item-modal");
    const closeBtn = document.querySelector("#modal-close");

    if (!dialog) {
        return;
    }

    if (closeBtn) {
        closeBtn.addEventListener("click", () => {
            dialog.close();
        });
    }

    dialog.addEventListener("click", (event) => {
        if (event.target === dialog) {
            dialog.close();
        }
    });

    dialog.addEventListener("close", () => {
        if (lastTriggerElement && typeof lastTriggerElement.focus === "function") {
            lastTriggerElement.focus();
            lastTriggerElement = null;
        }
    });
}

export function openItemModal(item, isSaved, onToggleSave, triggerEl) {
    const dialog = document.querySelector("#item-modal");
    const titleEl = document.querySelector("#modal-title");
    const bodyEl = document.querySelector("#modal-body");

    if (!dialog || !titleEl || !bodyEl) {
        return;
    }

    lastTriggerElement = triggerEl || document.activeElement;
    titleEl.textContent = item.title;

    const modalSelarLink = item.selarUrl
        ? `<a href="${item.selarUrl}" target="_blank" rel="noopener noreferrer" class="action-link action-link-secondary">Open on Selar</a>`
        : "";

    bodyEl.innerHTML = `
        <img src="${item.image}" alt="${item.alt}" class="resource-thumb" width="480" height="300" loading="lazy">
        <div class="dialog-meta">
            <span class="tag-chip">${item.category}</span>
            <span class="tag-chip">${item.format}</span>
            <span class="tag-chip">${item.theme}</span>
            <span class="tag-chip">${item.channelOrAccess}</span>
        </div>
        <p>${item.summary}</p>
        <div class="action-group">
            <button type="button" id="modal-save-button" class="action-link action-link-primary">
                ${isSaved ? "Remove from Saved" : "Save Resource"}
            </button>
            ${modalSelarLink}
            <button type="button" id="modal-done-button" class="action-link action-link-outline">Close</button>
        </div>
    `;

    const saveBtn = bodyEl.querySelector("#modal-save-button");
    const doneBtn = bodyEl.querySelector("#modal-done-button");

    if (saveBtn && typeof onToggleSave === "function") {
        saveBtn.addEventListener("click", () => {
            const nowSaved = onToggleSave(item.id);
            saveBtn.textContent = nowSaved ? "Remove from Saved" : "Save Resource";
        });
    }

    if (doneBtn) {
        doneBtn.addEventListener("click", () => {
            dialog.close();
        });
    }

    if (typeof dialog.showModal === "function") {
        dialog.showModal();
    } else {
        dialog.setAttribute("open", "");
    }
}