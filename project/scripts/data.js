const DATA_URL = "data/resources.json";

export async function fetchResources() {
    try {
        const response = await fetch(DATA_URL);

        if (!response.ok) {
            throw new Error(`HTTP error ${response.status} while fetching ${DATA_URL}`);
        }

        const data = await response.json();

        if (!data || !Array.isArray(data.items)) {
            throw new Error("Invalid JSON structure: expected an 'items' array.");
        }

        return data.items;
    } catch (error) {
        console.error("Failed to load SOMBOOKS resources:", error);
        return [];
    }
}