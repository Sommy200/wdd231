import { initNavigation, initFooterMeta } from "./nav.js";
import { fetchResources } from "./data.js";
import { renderCatalog } from "./catalog.js";
import { initModal } from "./modal.js";
import { renderFormSummary } from "./thankyou.js";

document.addEventListener("DOMContentLoaded", async () => {
    initNavigation();
    initFooterMeta();
    initModal();

    const page = document.body.dataset.page;

    if (page === "home") {
        const items = await fetchResources();
        renderCatalog({
            items,
            gridSelector: "#home-items-grid",
            statusSelector: "#catalog-status",
            limit: 6,
            persistFilter: false
        });
    } else if (page === "books") {
        const items = await fetchResources();
        renderCatalog({
            items,
            gridSelector: "#books-grid",
            statusSelector: "#catalog-status",
            limit: null,
            persistFilter: true
        });
    } else if (page === "thankyou") {
        renderFormSummary("#form-summary");
    }
});