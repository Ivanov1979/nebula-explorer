export function displayApod(data) {
    const container = document.querySelector("#apod-container");

    container.innerHTML = `
    <article class="apod-card">
      <h3>${data.title}</h3>
      <p class="apod-date">${data.date}</p>
      <img
        src="${data.url}"
        alt="${data.title}"
      >
      <p>${data.explanation}</p>
    </article>
  `;
}

export function displayApodError(message) {
    const container = document.querySelector("#apod-container");

    container.innerHTML = `
    <p class="error-message">${message}</p>
  `;
}