// ========================================
// Nebula Explorer
// ui.js
// Creates and updates interface content
// ========================================

/**
 * Safely converts text into HTML-safe content.
 *
 * @param {unknown} value
 * @returns {string}
 */
function escapeHtml(value) {
    return String(value ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}

/**
 * Displays NASA's Astronomy Picture of the Day.
 *
 * @param {Object} data
 */
export function displayApod(data) {
    const container = document.querySelector("#apod-container");

    if (!container) {
        return;
    }

    const title = escapeHtml(data.title || "NASA Astronomy Image");
    const date = escapeHtml(data.date || "Date unavailable");
    const explanation = escapeHtml(
        data.explanation || "No explanation is available."
    );

    const mediaUrl = data.hdurl || data.url || "";
    const mediaType = data.media_type || "image";

    let mediaMarkup = "";

    if (mediaType === "video") {
        mediaMarkup = `
      <a
        class="apod-video-link"
        href="${escapeHtml(mediaUrl)}"
        target="_blank"
        rel="noopener noreferrer"
      >
        View today's NASA video
      </a>
    `;
    } else {
        mediaMarkup = `
      <img
        src="${escapeHtml(mediaUrl)}"
        alt="${title}"
      >
    `;
    }

    container.innerHTML = `
    <article class="apod-card">
      <h3>${title}</h3>
      <p class="apod-date">${date}</p>
      ${mediaMarkup}
      <p>${explanation}</p>
    </article>
  `;
}

/**
 * Displays an APOD error message.
 *
 * @param {string} message
 */
export function displayApodError(message) {
    const container = document.querySelector("#apod-container");

    if (!container) {
        return;
    }

    container.innerHTML = `
    <p class="error-message">
      ${escapeHtml(message)}
    </p>
  `;
}

/**
 * Creates one NASA image result card.
 *
 * @param {Object} item
 * @returns {string}
 */
function createNebulaCard(item) {
    const information = item.data?.[0];
    const image = item.links?.[0];

    if (!information || !image?.href) {
        return "";
    }

    const title = information.title || "Untitled NASA image";
    const description =
        information.description ||
        "No description is available for this image.";

    const date = information.date_created
        ? information.date_created.slice(0, 10)
        : "Date unavailable";

    const nasaId = information.nasa_id || "Unknown";
    const center = information.center || "NASA";
    const photographer =
        information.photographer || "Not specified";
    const location = information.location || "Not specified";

    const keywords = Array.isArray(information.keywords)
        ? information.keywords.slice(0, 4).join(", ")
        : "None listed";

    return `
    <article class="nebula-card">
      <img
        src="${escapeHtml(image.href)}"
        alt="${escapeHtml(title)}"
        loading="lazy"
      >

      <div class="nebula-card-content">
        <p class="card-date">${escapeHtml(date)}</p>

        <h3>${escapeHtml(title)}</h3>

        <p class="card-description">
          ${escapeHtml(description)}
        </p>

        <dl class="card-details">
          <div>
            <dt>NASA ID</dt>
            <dd>${escapeHtml(nasaId)}</dd>
          </div>

          <div>
            <dt>Center</dt>
            <dd>${escapeHtml(center)}</dd>
          </div>

          <div>
            <dt>Photographer</dt>
            <dd>${escapeHtml(photographer)}</dd>
          </div>

          <div>
            <dt>Location</dt>
            <dd>${escapeHtml(location)}</dd>
          </div>

          <div>
            <dt>Keywords</dt>
            <dd>${escapeHtml(keywords)}</dd>
          </div>
        </dl>

        <button
          class="favorite-button"
          type="button"
          data-nasa-id="${escapeHtml(nasaId)}"
          aria-label="Save ${escapeHtml(title)} as a favorite"
        >
          ♡ Add to favorites
        </button>
      </div>
    </article>
  `;
}

/**
 * Displays NASA search results dynamically.
 *
 * @param {Object[]} items
 */
export function displayNebulaResults(items) {
    const resultsContainer =
        document.querySelector("#nebula-results");

    if (!resultsContainer) {
        return;
    }

    if (!Array.isArray(items) || items.length === 0) {
        resultsContainer.innerHTML = `
      <p class="empty-message">
        No NASA images were found for that search.
      </p>
    `;
        return;
    }

    const visibleItems = items
        .filter((item) => item.data?.[0] && item.links?.[0]?.href)
        .slice(0, 12);

    if (visibleItems.length === 0) {
        resultsContainer.innerHTML = `
      <p class="empty-message">
        NASA returned results, but no usable images were available.
      </p>
    `;
        return;
    }

    resultsContainer.innerHTML = visibleItems
        .map(createNebulaCard)
        .join("");
}

/**
 * Shows a loading message while NASA search results are loading.
 *
 * @param {string} searchTerm
 */
export function displaySearchLoading(searchTerm) {
    const status = document.querySelector("#search-status");
    const results = document.querySelector("#nebula-results");

    if (status) {
        status.textContent =
            `Searching NASA for "${searchTerm}"...`;
    }

    if (results) {
        results.innerHTML = `
      <div
        class="loading"
        aria-label="Loading NASA search results"
      ></div>
    `;
    }
}

/**
 * Shows a successful search message.
 *
 * @param {number} numberOfResults
 */
export function displaySearchSuccess(numberOfResults) {
    const status = document.querySelector("#search-status");

    if (!status) {
        return;
    }

    const resultWord =
        numberOfResults === 1 ? "result was" : "results were";

    status.textContent =
        `${numberOfResults} NASA ${resultWord} found.`;
}

/**
 * Displays a NASA search error.
 *
 * @param {string} message
 */
export function displaySearchError(message) {
    const status = document.querySelector("#search-status");
    const results = document.querySelector("#nebula-results");

    if (status) {
        status.textContent = "";
    }

    if (results) {
        results.innerHTML = `
      <p class="error-message">
        ${escapeHtml(message)}
      </p>
    `;
    }
}