// ========================================
// Nebula Explorer
// ui.js
// Creates and updates interface content
// ========================================

function escapeHtml(value) {
    return String(value ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}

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

    const mediaMarkup =
        mediaType === "video"
            ? `
        <a
          class="apod-video-link"
          href="${escapeHtml(mediaUrl)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          View today's NASA video
        </a>
      `
            : `
        <img
          src="${escapeHtml(mediaUrl)}"
          alt="${title}"
        >
      `;

    container.innerHTML = `
    <article class="apod-card">
      <h3>${title}</h3>
      <p class="apod-date">${date}</p>
      ${mediaMarkup}
      <p>${explanation}</p>
    </article>
  `;
}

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

function getNebulaData(item) {
    const information = item.data?.[0];
    const image = item.links?.[0];

    if (!information || !image?.href) {
        return null;
    }

    return {
        nasaId: information.nasa_id || crypto.randomUUID(),
        title: information.title || "Untitled NASA image",
        description:
            information.description ||
            "No description is available for this image.",
        date: information.date_created
            ? information.date_created.slice(0, 10)
            : "Date unavailable",
        center: information.center || "NASA",
        photographer:
            information.photographer || "Not specified",
        location: information.location || "Not specified",
        keywords: Array.isArray(information.keywords)
            ? information.keywords.slice(0, 4)
            : [],
        imageUrl: image.href
    };
}

function createNebulaCard(item) {
    const nebula = getNebulaData(item);

    if (!nebula) {
        return "";
    }

    const serializedNebula = escapeHtml(
        JSON.stringify(nebula)
    );

    return `
    <article class="nebula-card">
      <img
        src="${escapeHtml(nebula.imageUrl)}"
        alt="${escapeHtml(nebula.title)}"
        loading="lazy"
      >

      <div class="nebula-card-content">
        <p class="card-date">
          ${escapeHtml(nebula.date)}
        </p>

        <h3>${escapeHtml(nebula.title)}</h3>

        <p class="card-description">
          ${escapeHtml(nebula.description)}
        </p>

        <dl class="card-details">
          <div>
            <dt>NASA ID</dt>
            <dd>${escapeHtml(nebula.nasaId)}</dd>
          </div>

          <div>
            <dt>Center</dt>
            <dd>${escapeHtml(nebula.center)}</dd>
          </div>

          <div>
            <dt>Photographer</dt>
            <dd>${escapeHtml(nebula.photographer)}</dd>
          </div>

          <div>
            <dt>Location</dt>
            <dd>${escapeHtml(nebula.location)}</dd>
          </div>

          <div>
            <dt>Keywords</dt>
            <dd>
              ${escapeHtml(
        nebula.keywords.join(", ") || "None listed"
    )}
            </dd>
          </div>
        </dl>

        <button
          class="favorite-button"
          type="button"
          data-action="add-favorite"
          data-nebula='${serializedNebula}'
        >
          ♡ Add to favorites
        </button>
      </div>
    </article>
  `;
}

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

export function displayFavorites(favorites) {
    const container =
        document.querySelector("#favorites-container");

    if (!container) {
        return;
    }

    if (!Array.isArray(favorites) || favorites.length === 0) {
        container.classList.remove("nebula-grid");

        container.innerHTML = `
      <p class="empty-message">
        No favorites saved yet.
      </p>
    `;
        return;
    }

    container.classList.add("nebula-grid");

    container.innerHTML = favorites
        .map(
            (favorite) => `
        <article class="nebula-card">
          <img
            src="${escapeHtml(favorite.imageUrl)}"
            alt="${escapeHtml(favorite.title)}"
            loading="lazy"
          >

          <div class="nebula-card-content">
            <p class="card-date">
              ${escapeHtml(favorite.date)}
            </p>

            <h3>${escapeHtml(favorite.title)}</h3>

            <p class="card-description">
              ${escapeHtml(favorite.description)}
            </p>

            <dl class="card-details">
              <div>
                <dt>NASA ID</dt>
                <dd>${escapeHtml(favorite.nasaId)}</dd>
              </div>

              <div>
                <dt>Center</dt>
                <dd>${escapeHtml(favorite.center)}</dd>
              </div>

              <div>
                <dt>Location</dt>
                <dd>${escapeHtml(favorite.location)}</dd>
              </div>
            </dl>

            <button
              class="remove-favorite-button"
              type="button"
              data-action="remove-favorite"
              data-nasa-id="${escapeHtml(favorite.nasaId)}"
            >
              Remove favorite
            </button>
          </div>
        </article>
      `
        )
        .join("");
}

export function showFavoriteMessage(message) {
    const status = document.querySelector("#search-status");

    if (!status) {
        return;
    }

    status.textContent = message;
}