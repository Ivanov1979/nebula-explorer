// ========================================
// Nebula Explorer
// api.js
// Handles all requests to NASA APIs
// ========================================

// NASA Astronomy Picture of the Day endpoint
const APOD_URL =
    "https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY";

// NASA Image and Video Library endpoint
const NASA_IMAGE_SEARCH_URL =
    "https://images-api.nasa.gov/search";

/**
 * Retrieves NASA's Astronomy Picture of the Day.
 *
 * @returns {Promise<Object>} APOD JSON object.
 * @throws {Error} If the request fails.
 */
export async function getApod() {
    try {
        const response = await fetch(APOD_URL);

        if (!response.ok) {
            throw new Error(
                `NASA APOD request failed with status ${response.status}`
            );
        }

        return await response.json();
    } catch (error) {
        console.error("APOD Error:", error);
        throw error;
    }
}

/**
 * Searches NASA's Image and Video Library.
 *
 * @param {string} searchTerm - Search term entered by the user.
 * @returns {Promise<Array>} Array of NASA image results.
 * @throws {Error} If the request fails or the JSON is invalid.
 */
export async function searchNasaImages(searchTerm = "nebula") {
    try {
        const cleanSearchTerm = searchTerm.trim();

        if (!cleanSearchTerm) {
            throw new Error("A search term is required.");
        }

        const params = new URLSearchParams({
            q: cleanSearchTerm,
            media_type: "image"
        });

        const requestUrl =
            `${NASA_IMAGE_SEARCH_URL}?${params.toString()}`;

        const response = await fetch(requestUrl);

        if (!response.ok) {
            throw new Error(
                `NASA Search request failed with status ${response.status}`
            );
        }

        const data = await response.json();

        if (
            !data.collection ||
            !Array.isArray(data.collection.items)
        ) {
            throw new Error(
                "NASA returned an unexpected JSON structure."
            );
        }

        return data.collection.items;
    } catch (error) {
        console.error("NASA Search Error:", error);
        throw error;
    }
}