const setupElement = document.getElementById("setup");
const punchlineElement = document.getElementById("punchline");
const jokeButton = document.getElementById("jokeBtn");
const messageElement = document.getElementById("message");

const apiURL = "https://official-joke-api.appspot.com/random_joke";

async function getJoke() {
    jokeButton.disabled = true;

    setupElement.textContent = "Getting a funny joke...";
    punchlineElement.textContent = "";
    messageElement.textContent = "";

    try {
        const response = await fetch(apiURL);

        if (!response.ok) {
            throw new Error("Failed to fetch joke");
        }

        const data = await response.json();

        setupElement.textContent = data.setup;
        punchlineElement.textContent = data.punchline;

    } catch (error) {
        setupElement.textContent = "Oops! No jokes right now. 😅";
        punchlineElement.textContent = "";
        messageElement.textContent =
            "Please check your internet connection and try again.";
    } finally {
        jokeButton.disabled = false;
    }
}

jokeButton.addEventListener("click", getJoke);

getJoke();