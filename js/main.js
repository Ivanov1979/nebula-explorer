import {
    getApod,
    searchNasaImages
} from "./api.js";

import {
    displayApod,
    displayApodError,
    displayFavorites,
    displayNebulaResults,
    displaySearchError,
    displaySearchLoading,
    displaySearchSuccess,
    showFavoriteMessage
} from "./ui.js";

import {
    addFavorite,
    getFavorites,
    isFavorite,
    removeFavorite
} from "./storage.js";

const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#search-input");
const resultsContainer =
    document.querySelector("#nebula-results");
const favoritesContainer =
    document.querySelector("#favorites-container");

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

function handleResultClick(event) {
    const favoriteButton = event.target.closest(
        '[data-action="add-favorite"]'
    );

    if (!favoriteButton) {
        return;
    }

    try {
        const nebula = JSON.parse(
            favoriteButton.dataset.nebula
        );

        if (isFavorite(nebula.nasaId)) {
            showFavoriteMessage(
                `${nebula.title} is already in your favorites.`
            );
            return;
        }

        const updatedFavorites = addFavorite(nebula);

        displayFavorites(updatedFavorites);

        favoriteButton.textContent = "♥ Saved";
        favoriteButton.disabled = true;

        showFavoriteMessage(
            `${nebula.title} was added to favorites.`
        );
    } catch (error) {
        console.error("Could not save favorite:", error);

        showFavoriteMessage(
            "This nebula could not be saved."
        );
    }
}

function handleFavoriteClick(event) {
    const removeButton = event.target.closest(
        '[data-action="remove-favorite"]'
    );

    if (!removeButton) {
        return;
    }

    const nasaId = removeButton.dataset.nasaId;
    const updatedFavorites = removeFavorite(nasaId);

    displayFavorites(updatedFavorites);
    showFavoriteMessage("The favorite was removed.");
}

function initializeApp() {
    if (
        !searchForm ||
        !searchInput ||
        !resultsContainer ||
        !favoritesContainer
    ) {
        console.error(
            "One or more required interface elements were not found."
        );
        return;
    }

    searchForm.addEventListener("submit", handleSearch);
    resultsContainer.addEventListener("click", handleResultClick);
    favoritesContainer.addEventListener(
        "click",
        handleFavoriteClick
    );

    displayFavorites(getFavorites());

    loadApod();
    loadNebulaResults("Orion Nebula");
}

initializeApp();