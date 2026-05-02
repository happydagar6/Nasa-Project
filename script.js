const API_KEY = "DEMO_KEY"; // Replace with your NASA API key
const BASE_URL = "https://api.nasa.gov/planetary/apod";

const container = document.getElementById("current-image-container");
const form = document.getElementById("search-form");
const input = document.getElementById("search-input");
const historyList = document.getElementById("search-history");

async function getCurrentImageOfTheDay() {
    const currentDate = new Date().toISOString().split("T")[0];

    try {
        const response = await fetch(`${BASE_URL}?api_key=${API_KEY}&date=${currentDate}`);
        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }
        const data = await response.json();
        displayData(data, `NASA Picture of the Day: ${currentDate}`);
    } catch (error) {
        showError(error.message);
    }
}

async function getImageOfTheDay(date) {
    try {
        const response = await fetch(`${BASE_URL}?api_key=${API_KEY}&date=${date}`);
        if (!response.ok) throw new Error("Failed to fetch data");
        const data = await response.json();

        displayData(data, `NASA Picture of the Day: ${date}`);
        saveSearch(date);
    } catch (error) {
        showError(error.message);
    }
}

// Renders the API data to the DOM
function displayData(data, title) {
    container.innerHTML = `
        <h2>${title}</h2>
        <h3>${data.title}</h3>
        <img src="${data.url}" alt="${data.title}" class="apod-image">
        <p>${data.explanation}</p>
    `;
}

function showError(message) {
    container.innerHTML = `<p class="error-message">${message}</p>`;
}

function saveSearch(date) {
    let searches = JSON.parse(localStorage.getItem("searchHistory")) || []; // Get existing search history or initialize an empty array
    if (!searches.includes(date)) {
        searches.push(date); // Add the new search date to the history
        localStorage.setItem("searchHistory", JSON.stringify(searches)); // Save the updated history back to localStorage
    }
}

// Update the search history UI
function addSearchToHistory() {
    historyList.innerHTML = ""; // Clear existing history
    const searches = JSON.parse(localStorage.getItem("searchHistory")) || [];

    searches.forEach(date => {
        const li = document.createElement("li");
        li.textContent = date; // Set the text of the list item to the search date

        li.addEventListener("click", () => {
            getImageOfTheDay(date); // Fetch and display the image for the clicked date
        });
        historyList.appendChild(li); // Add the new search date to the history list in the UI
    })
}

form.addEventListener("submit", (e) => {
    e.preventDefault(); // Prevent the default form submission behavior
    const selectedDate = input.value; // Get the value from the input field
    if (selectedDate) {
        getImageOfTheDay(selectedDate); // Fetch and display the image for the selected date
    };
});

// Initialize the app by fetching the current image of the day and updating the search history
getCurrentImageOfTheDay();
addSearchToHistory();