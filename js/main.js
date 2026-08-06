import {
    getApod,
    searchNasaImages
} from "./api.js";

import {
    displayApod,
    displayApodError,
    displayNebulaResults,
    displaySearchError,
    displaySearchLoading,
    displaySearchSuccess
} from "./ui.js";

const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#search-input");

async function loadApod() {
    try {
        const apodData = await getApod();
        displayApod(apodData);
    } catch (error) {
        console.error("APOD loading error:", error);

        displayApodError(
            "NASA's Astronomy Picture of the Day could not be loaded."
        );
    }
}

async function loadNebulaResults(searchTerm) {
    displaySearchLoading(searchTerm);

    try {
        const results = await searchNasaImages(searchTerm);

        displayNebulaResults(results);
        displaySearchSuccess(results.length);
    } catch (error) {
        console.error("NASA image search error:", error);

        displaySearchError(
            "NASA's image collection could not be loaded."
        );
    }
}

function handleSearch(event) {
    event.preventDefault();

    const searchTerm = searchInput.value.trim();

    if (!searchTerm) {
        displaySearchError(
            "Please enter a nebula or astronomy search term."
        );

        searchInput.focus();
        return;
    }

    loadNebulaResults(searchTerm);
}

function initializeApp() {
    if (!searchForm || !searchInput) {
        console.error("The search form or search input was not found.");
        return;
    }

    searchForm.addEventListener("submit", handleSearch);

    loadApod();
    loadNebulaResults("nebula");
}

initializeApp();