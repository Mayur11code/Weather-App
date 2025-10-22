// --- 1. DATA FETCHING ---
// This function's only job is to get data from the API.
export async function getWeatherData(location) {
    if (!location) {
        throw new Error("Location cannot be empty.");
    }

    const apiKey = '4WNBKVMFPSCAFA7LWSPMN9CHF';
    const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?key=${apiKey}`);

    if (!response.ok) {
        // Let the caller handle what this error means (e.g., "Location not found")
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    return response.json(); // The "try...catch" will be in the function that calls this
}

// --- 2. DATA PROCESSING ---
// This function's only job is to organize the raw JSON.
export function organizeData(data) {
    try {
        // Safely extract data. 
        // If 'data.currentConditions' doesn't exist, this will fail...
        console.log(data);
        const organized = {
            Location: data.resolvedAddress,
            Timezone: data.timezone,
            Temp: data.currentConditions.temp,
            Feelslike: data.currentConditions.feelslike,
            date: data.currentConditions.datetime,
            description : data.description,
            icon : data.currentConditions.icon,
            // Add more fields as needed
        };
        // ...and jump to the 'catch' block.
        
        return organized;

    } catch (processingError) {
        // This catches errors like "Cannot read properties of undefined (reading 'temp')"
        console.error("Failed to process data:", processingError);
        // Throw a new, user-friendly error.
        throw new Error("Weather data format was incorrect.");
    }
}