const LANGUAGE_KEY = "nebulaExplorerLanguage";

const translations = {
    en: {
        home: "Home",
        searchNav: "Search",
        favoritesNav: "Favorites",
        heroTitle: "Discover the Universe",
        heroText:
            "Explore beautiful nebulae using NASA data and interactive astronomy tools.",
        apodTitle: "Astronomy Picture of the Day",
        libraryLabel: "NASA Image Library",
        exploreTitle: "Explore Nebulae",
        catalogDescription:
            "Search NASA's astronomical image collection and discover remarkable nebulae throughout the universe.",
        searchLabel: "Search for a nebula",
        searchButton: "Search NASA",
        savedCollection: "Saved Collection",
        favoritesTitle: "Favorites",
        favoritesDescription:
            "Your saved nebulae remain available after refreshing the page.",
        noFavorites: "No favorites saved yet.",
        languageButton: "Español"
    },

    es: {
        home: "Inicio",
        searchNav: "Buscar",
        favoritesNav: "Favoritos",
        heroTitle: "Descubre el Universo",
        heroText:
            "Explora hermosas nebulosas utilizando datos de la NASA y herramientas interactivas de astronomía.",
        apodTitle: "Imagen Astronómica del Día",
        libraryLabel: "Biblioteca de Imágenes de la NASA",
        exploreTitle: "Explorar Nebulosas",
        catalogDescription:
            "Busca en la colección astronómica de la NASA y descubre nebulosas extraordinarias del universo.",
        searchLabel: "Buscar una nebulosa",
        searchButton: "Buscar en la NASA",
        savedCollection: "Colección Guardada",
        favoritesTitle: "Favoritos",
        favoritesDescription:
            "Tus nebulosas guardadas seguirán disponibles después de actualizar la página.",
        noFavorites: "Todavía no hay favoritos guardados.",
        languageButton: "English"
    }
};

export function getLanguage() {
    return localStorage.getItem(LANGUAGE_KEY) || "en";
}

export function setLanguage(language) {
    localStorage.setItem(LANGUAGE_KEY, language);
}

export function translate(key, language = getLanguage()) {
    return translations[language]?.[key] || key;
}

export function applyLanguage(language) {
    document.documentElement.lang = language;

    document.querySelectorAll("[data-i18n]").forEach((element) => {
        const key = element.dataset.i18n;
        element.textContent = translate(key, language);
    });

    const languageButton =
        document.querySelector("#language-toggle");

    if (languageButton) {
        languageButton.textContent =
            translate("languageButton", language);
    }

    const searchInput =
        document.querySelector("#search-input");

    if (searchInput) {
        searchInput.placeholder =
            language === "es"
                ? "Ejemplo: Nebulosa de Orión"
                : "Example: Orion Nebula";
    }
}