// ========================================
// Nebula Explorer
// storage.js
// Manages favorite nebulae in localStorage
// ========================================

const FAVORITES_KEY = "nebulaExplorerFavorites";

/**
 * Retrieves all saved favorites.
 *
 * @returns {Array}
 */
export function getFavorites() {
    const savedFavorites =
        localStorage.getItem(FAVORITES_KEY);

    if (!savedFavorites) {
        return [];
    }

    try {
        const parsedFavorites =
            JSON.parse(savedFavorites);

        return Array.isArray(parsedFavorites)
            ? parsedFavorites
            : [];
    } catch (error) {
        console.error(
            "Could not read saved favorites:",
            error
        );

        return [];
    }
}

/**
 * Saves the complete favorites array.
 *
 * @param {Array} favorites
 */
export function saveFavorites(favorites) {
    localStorage.setItem(
        FAVORITES_KEY,
        JSON.stringify(favorites)
    );
}

/**
 * Checks whether a nebula is already saved.
 *
 * @param {string} nasaId
 * @returns {boolean}
 */
export function isFavorite(nasaId) {
    return getFavorites().some(
        (favorite) =>
            favorite.nasaId === nasaId
    );
}

/**
 * Adds a nebula to favorites.
 *
 * @param {Object} nebula
 * @returns {Array}
 */
export function addFavorite(nebula) {
    const favorites =
        getFavorites();

    const alreadyExists =
        favorites.some(
            (favorite) =>
                favorite.nasaId === nebula.nasaId
        );

    if (alreadyExists) {
        return favorites;
    }

    const updatedFavorites = [
        ...favorites,
        nebula
    ];

    saveFavorites(
        updatedFavorites
    );

    return updatedFavorites;
}

/**
 * Removes a nebula from favorites.
 *
 * @param {string} nasaId
 * @returns {Array}
 */
export function removeFavorite(nasaId) {
    const favorites =
        getFavorites();

    const updatedFavorites =
        favorites.filter(
            (favorite) =>
                favorite.nasaId !== nasaId
        );

    saveFavorites(
        updatedFavorites
    );

    return updatedFavorites;
}