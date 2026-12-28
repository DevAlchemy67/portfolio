// JavaScript and Weather API Instruction Checklist
//
// This file contains comments only. No JavaScript is included.
//
// STEP 1 - Initialize the page
// - Wait for the DOM to be ready before selecting elements.
// - Cache references to navigation, forms, project cards, and weather elements.
//
// STEP 2 - Add navigation interactivity
// - Initialize Bootstrap navbar and other Bootstrap components.
// - Close the mobile navbar after a navigation link is selected.
// - Add scroll spy behavior for the active navigation link.
//
// STEP 3 - Add theme interactivity
// - Add a light and dark mode toggle.
// - Save the selected theme and apply it on page load.
//
// STEP 4 - Add project interactivity
// - Filter project cards by category.
// - Search project cards by title, description, or technology.
// - Show an empty state when no projects match.
//
// STEP 5 - Add contact form interactivity
// - Validate required fields and email format.
// - Show inline validation feedback and a success or error message.
//
// STEP 6 - Choose a weather API
// - Choose Open-Meteo for a keyless starter or OpenWeatherMap for API key access.
// - Review the provider documentation for geocoding, current weather, and forecast endpoints.
//
// STEP 7 - Configure weather API access
// - Add the provider endpoint and any required API key.
// - Never commit a private API key to this repository.
// - Use a server-side proxy if the provider key must remain secret.
//
// STEP 8 - Build the weather search flow
// - Read the city from the weather search form.
// - Show a loading state while the request is running.
// - Convert the city name to coordinates using the provider geocoding endpoint.
// - Request current weather and forecast data using those coordinates.
//
// STEP 9 - Handle weather requests safely
// - Use async and await with try, catch, and finally blocks.
// - Check HTTP status codes and handle network failures.
// - Handle missing data, invalid cities, and rate limits.
// - Cancel stale requests when a new search starts.
//
// STEP 10 - Render weather results
// - Display temperature, weather description, location, and other current conditions.
// - Display a multi-day forecast in responsive cards.
// - Clear previous results or show an error when a request fails.
//
// STEP 11 - Add advanced weather interactions
// - Add a Celsius and Fahrenheit unit toggle.
// - Add a refresh button for the last successful location.
// - Add optional browser geolocation with permission and error handling.
// - Cache recent searches only if needed and clearly handle stored data.
//
// STEP 12 - Test the JavaScript features
// - Test every button, form, filter, toggle, and navigation control.
// - Test weather loading, success, empty, error, and rate-limit states.
// - Test offline behavior, invalid input, and rapid repeated searches.
