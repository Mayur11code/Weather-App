import { getWeatherData,organizeData } from "./api";
import { Showweather, showError, clearPreviousResults } from "./dom";
import { domcontroller } from "./dom";
import './style.css';

domcontroller.form.addEventListener('submit', async function (e) {
   try{ e.preventDefault();
       e.preventDefault();
       clearPreviousResults();
       const locationInput = domcontroller.form.querySelector("#search-input").value.trim();
       let data = await getWeatherData(locationInput);
       let organizedData = organizeData(data);
       Showweather(organizedData);
   } catch (error) {
       showError(error.message+" aKa Don't throw bullshit maannn");
   }

});