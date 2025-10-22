// Show weather
// Show error messages
// Clear previous results

let domcontroller = (function () {

    const weatherresult = document.getElementById('weather-container');
    const errormsg = document.getElementById('errorMessage');
    const form = document.getElementById('search-form');
    const clearButton = document.getElementById('clear-button');
    const searchbtn = document.getElementById('search-btn');
    const weatherIcon = document.querySelector('.weather-icon');


    return { weatherresult, errormsg, form, clearButton, searchbtn, weatherIcon };



})();


async function Showweather(data) {

    if (!data) {
        showError("No data found");
        return;


    }


    const body = document.body;
    const temp = parseFloat(data.Temp); // Ensure it's a number

    // 1. Clear previous temp classes
    body.classList.remove('hot', 'cold', 'moderate');

    // 2. Add new class based on temp
    if (temp > 30) { // Over 30 is hot
        body.classList.add('hot');
    } else if (temp < 10) { // Under 10 is cold
        body.classList.add('cold');
    } else { // Anything in between
        body.classList.add('moderate');
    }


    const iconContainer = domcontroller.weatherresult.querySelector('.weather-icon');
    iconContainer.innerHTML = ''; // Clear old icon

    try {
        console.log(data.icon);
        // Dynamically import the icon module
        const iconModule = await import(`./icons/${data.icon}.png`);

        // Create and add the new icon
        const weatherIcon = new Image();
        weatherIcon.src = iconModule.default; // .default is how bundlers give you the path
        weatherIcon.alt = data.description;
        iconContainer.appendChild(weatherIcon);

    } catch (err) {
        console.error("Failed to load icon:", err);
        // Don't show a broken image, just leave the container empty
    }


    domcontroller.weatherresult.classList.remove('invisible');
    domcontroller.weatherresult.querySelector('.location').textContent = data.Location;
    domcontroller.weatherresult.querySelector('.date').textContent = `Time: ${data.date}`;
    domcontroller.weatherresult.querySelector('.temperature').textContent = `${data.Temp}°F`;
    domcontroller.weatherresult.querySelector('.weather-condition').textContent = `Feels like: ${data.Feelslike}°F`;
    domcontroller.weatherresult.querySelector('.description').textContent = data.description;
    domcontroller.clearButton.classList.remove('invisible');




}


function showError(message) {
    domcontroller.errormsg.classList.remove('invisible');
    domcontroller.errormsg.textContent = message;
}

function clearPreviousResults() {
    domcontroller.errormsg.classList.add('invisible');
    domcontroller.errormsg.textContent = '';
    domcontroller.weatherresult.classList.add('invisible');
    domcontroller.weatherresult.querySelector('.location').textContent = '';
    domcontroller.weatherresult.querySelector('.date').textContent = '';
    domcontroller.weatherresult.querySelector('.temperature').textContent = '';
    domcontroller.weatherresult.querySelector('.weather-condition').textContent = '';
    domcontroller.weatherresult.querySelector('.description').textContent = '';
    domcontroller.clearButton.classList.add('invisible');
    domcontroller.weatherIcon.innerHTML = '';

}



domcontroller.clearButton.addEventListener('click', function () {
    clearPreviousResults();
});


export { Showweather, showError, clearPreviousResults, domcontroller };