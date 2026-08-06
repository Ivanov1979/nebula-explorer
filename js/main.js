import { getApod } from "./api.js";
import { displayApod, displayApodError } from "./ui.js";

async function initializeApp() {
    try {
        const apodData = await getApod();
        displayApod(apodData);
    } catch (error) {
        console.error(error);
        displayApodError(
            "NASA's Astronomy Picture of the Day could not be loaded."
        );
    }
}

initializeApp();