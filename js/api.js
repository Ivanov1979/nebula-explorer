// ========================================
// Nebula Explorer
// api.js
// Handles all requests to NASA APIs
// ========================================

const APOD_URL =
    "https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY";

const NASA_IMAGE_SEARCH_URL =
    "https://images-api.nasa.gov/search";

/**
 * Waits for a specified amount of time.
 *
 * @param {number} milliseconds
 * @returns {Promise<void>}
 */
function wait(milliseconds) {
    return new Promise((resolve) => {
        window.setTimeout(resolve, milliseconds);
    });
}

/**
 * Retrieves JSON from an API endpoint.
 *
 * @param {string} url
 * @param {string} requestName
 * @returns {Promise<Object>}
 */
async function fetchJson(url, requestName) {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(
            `${requestName} failed with status ${response.status}`
        );
    }

    return response.json();
}

/**
 * Retrieves NASA's Astronomy Picture of the Day.
 *
 * The request is retried once if NASA is temporarily unavailable.
 *
 * @returns {Promise<Object>}
 */
export async function getApod() {
    try {
        return await fetchJson(
            APOD_URL,
            "NASA APOD request"
        );
    } catch (firstError) {
        console.warn(
            "First APOD request failed. Retrying...",
            firstError
        );

        await wait(2000);

        return fetchJson(
            APOD_URL,
            "NASA APOD retry"
        );
    }
}

/**
 * Searches the NASA Image and Video Library.
 *
 * @param {string} searchTerm
 * @returns {Promise<Array>}
 */
export async function searchNasaImages(
    searchTerm = "nebula"
) {
    const cleanSearchTerm =
        searchTerm.trim();

    if (!cleanSearchTerm) {
        throw new Error(
            "A search term is required."
        );
    }

    const params =
        new URLSearchParams({
            q: cleanSearchTerm,
            media_type: "image"
        });

    const requestUrl =
        `${NASA_IMAGE_SEARCH_URL}?${params.toString()}`;

    const data =
        await fetchJson(
            requestUrl,
            "NASA image search request"
        );

    if (
        !data.collection ||
        !Array.isArray(
            data.collection.items
        )
    ) {
        throw new Error(
            "NASA returned an unexpected JSON structure."
        );
    }

    return data.collection.items;
}