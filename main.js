console.log('Hello, world');
// Quick test to check our JS is running
console.log(API_KEY);

import { API_URL, API_KEY } from "./config.js";

const URL = 'https://api.thecatapi.com/v1/images/search?limit=10';
// API endpoint: returns 3 random cat images in JSON format

const imgList = document.querySelectorAll('img');
// Selects ALL <img> tags on the page (returns a NodeList, similar to an array)

const btn = document.querySelector('#newCatBtn');
// Selects the button with id="newCatBtn"

async function loadNewCat() {
  // Define an async function (so we can use await inside)

  const res = await fetch(URL);
  // Fetch data from the Cat API → returns a Response object

  const data = await res.json();
  // Convert the response into JSON (array of cat objects with .url)

  console.log(data);
  // Debug: print the array of cat objects in the console

  imgList.forEach((img, index) => {
    // Loop over each <img> we selected from the page
    // 'img' is the <img> element, 'index' is its position (0, 1, 2, ...)

    if (data[index]) {
      // Safety check: only assign if data exists at that index
      img.src = data[index].url;
      // Set the src attribute of the <img> to the cat image URL
    }
  });
}

// Load cats immediately when the page starts
loadNewCat();

// Add an event listener so every time we click the button,
// we call loadNewCat() again to fetch fresh cat images
btn.addEventListener('click', loadNewCat);
