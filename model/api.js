const axios = require('axios');
const newcp = require('../connection/connection');
const dotenv = require('dotenv');

const path = require('path')

dotenv.config({ path :  path.resolve( __dirname , '../.env')})

async function getCurrentWeather(location) {
    const apiKey = process.env.weather_api_key;
    const apiUrl = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}`;

    try {
        const response = await axios.get(apiUrl);
        const weatherData = response.data;

//         {
//   "location": {
//     "name": "Lagos",
//     "region": "",
//     "country": "Nigeria",
//     "lat": 6.45,
//     "lon": 3.4
//   },
//   "current": {
//     "temp_c": 28.5,
//     "condition": {
//       "text": "Partly cloudy",
//       "icon": "//cdn.weatherapi.com/weather/64x64/day/116.png"
//     },
//     "humidity": 80
//   }
// }

        const locationName = weatherData.location.name;
        const temp = weatherData.current.temp_c; 
        const description = weatherData.current.condition.text; 
        const humidity = weatherData.current.humidity; 
console.log(locationName, temp, description, humidity);
        return {
            location: locationName,
            temperature: temp,
            desc: description,
            hum: humidity
        };
    } catch (error) {
        console.error('Error fetching weather data:', error.message);
    }
}

// getCurrentWeather('Berger, Lagos Nigeria');
function generateTicketNumber() {
const ticketnumber = Math.random().toString(36).substring(2, 10).toUpperCase();
return "TCK-" + ticketnumber;
}

async function ticketprice(title, description, ticket_status, start_location, end_location,price, passenger_id) {
    try{
        let ticket_number;
        let inserted = false;
        while(!inserted){
            ticket_number = generateTicketNumber();

            try{
                
            const [ticket]= await newcp.newPool.query( 'INSERT INTO tickets (ticket_number, title, description, ticket_status, start_location, end_location, price, passenger_id) VALUES (?, ?, ?, ?, ?,?, ?,?)',
                [ ticket_number, title, description, ticket_status,start_location, end_location,price, passenger_id]);
                inserted = true;
            }
            catch (err) {
                        // ER_DUP_ENTRY = duplicate ticket_number
                        if (err.code !== "ER_DUP_ENTRY") {
                            throw err;
                        }
                    }
        }
    return {success:true, status:200};
    
    }
    catch(err){
        console.log(err.message);
        return {success:false, status:500};
    }
}


async function getpassengerandticketdetails(){
    try{
        const [rows]= await newcp.newPool.query(
            `SELECT p.p_name, t.ticket_number, t.start_location, t.end_location, t.price
            FROM passengers p
            JOIN tickets t ON p.passenger_id = t.passenger_id limit 1;`
        );
        return rows[0];
        // console.log(rows[0]);
    }
    catch(err){
        console.log(err.message);
        return [];
    }
}
// getpassengerandticketdetails();
module.exports = { getCurrentWeather, ticketprice, getpassengerandticketdetails };