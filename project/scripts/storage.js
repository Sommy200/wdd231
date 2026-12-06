const FILTER_KEY = "sombooks_active_filter";
const SAVED_KEY = "sombooks_saved_ids";

export function getSavedFilter(defaultFilter = "all") {
    try {
        return localStorage.getItem(FILTER_KEY) || defaultFilter;
    } catch (error) {
        console.warn("Unable to read filter preference from localStorage:", error);
        return defaultFilter;
    }
}

export function setSavedFilter(filterValue) {
    try {
        localStorage.setItem(FILTER_KEY, filterValue);
    } catch (error) {
        console.warn("Unable to save filter preference to localStorage:", error);
    }
}

export function getSavedIds() {
    try {
        const raw = localStorage.getItem(SAVED_KEY);
        if (!raw) {
            return [];
        }
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        console.warn("Unable to read saved IDs from localStorage:", error);
        return [];
    }
}

export function toggleSavedId(itemId) {
    const current = getSavedIds();
    const exists = current.includes(itemId);
    const updated = exists
        ? current.filter((id) => id !== itemId)
        : [...current, itemId];

    try {
        localStorage.setItem(SAVED_KEY, JSON.stringify(updated));
    } catch (error) {
        console.warn("Unable to update saved IDs in localStorage:", error);
    }

    return updated;
}