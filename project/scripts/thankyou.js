const FIELD_LABELS = [
    ["name", "Full Name"],
    ["email", "Email Address"],
    ["topic", "Topic"],
    ["channel", "Preferred Channel"],
    ["message", "Message"]
];

export function renderFormSummary(containerSelector = "#form-summary") {
    const listEl = document.querySelector(containerSelector);
    if (!listEl) {
        return;
    }

    const params = new URLSearchParams(window.location.search);
    listEl.innerHTML = "";

    let hasAnyValue = false;

    FIELD_LABELS.forEach(([key, label]) => {
        const value = params.get(key);
        if (value && value.trim() !== "") {
            hasAnyValue = true;

            const row = document.createElement("div");
            row.className = "summary-item";

            const dt = document.createElement("dt");
            dt.textContent = label;

            const dd = document.createElement("dd");
            dd.textContent = value.trim();

            row.append(dt, dd);
            listEl.append(row);
        }
    });

    if (!hasAnyValue) {
        const emptyMsg = document.createElement("p");
        emptyMsg.textContent = "No form parameters were found in the URL.";
        listEl.append(emptyMsg);
    }
}