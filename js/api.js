const APOD_URL =
    "https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY";

export async function getApod() {
    const response = await fetch(APOD_URL);

    if (!response.ok) {
        throw new Error(`NASA API request failed: ${response.status}`);
    }

    return response.json();
}