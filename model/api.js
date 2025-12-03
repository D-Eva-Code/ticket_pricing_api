const axios = require('axios');
const newcp = require('../connection/connection');
const dotenv = require('dotenv');

const path = require('path')

dotenv.config({ path :  path.resolve( __dirname , '../.env')})

async function getCurrentWeather(location) {
    const apiKey = process.env.weather_api_key;
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${apiKey}&units=metric`; // Example with OpenWeatherMap

    try {
        const response = await axios.get(apiUrl);
        const weatherData = response.data;
        const locationn = weatherData.name;
        const temp = weatherData.main.temp;
        const description = weatherData.weather[0].description;
        const humidity = weatherData.main.humidity;
        // console.log(locationn);
        // console.log(`Temperature: ${weatherData.main.temp}°C`);
        // console.log(`Description: ${weatherData.weather[0].description}`);
        // console.log(`Humidity: ${weatherData.main.humidity}%`);
        const dataobj = {location: locationn, temperature: temp, desc: description, hum: humidity};
        return dataobj;
        // console.log(dataobj);
    } catch (error) {
        console.error('Error fetching weather data:', error.message);
    }
}

// getCurrentWeather('Nigeria');

async function ticketprice(title, description, ticket_status, start_location, end_location,price) {
    try{
    const [ticket]= await newcp.newPool.query( 'INSERT INTO tickets (title, description, ticket_status, start_location, end_location, price) VALUES (?, ?, ?, ?, ?,?)',
        [title, description, ticket_status,start_location, end_location,price]);
    return {success:true, status:200};
    
    }
    catch(err){
        console.log(err.message);
        return {success:false, status:500};
    }
}
module.exports = { getCurrentWeather, ticketprice };