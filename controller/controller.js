const { getCurrentWeather, ticketprice } = require('../model/api');
const { getDistanceInKm } = require('../model/distanceapi');

async function getTicketPriceC(req, res){
    try{
   let {title, description, ticket_status, start_location, end_location} = req.body;
    let weatherdetail = await getCurrentWeather(end_location);
    let distance = await getDistanceInKm(start_location, end_location);
        let isBadWeather = false;
        let rate = 120;
        let price_increment = 0;
      let price;
        if (distance) {
            price = distance.distanceKm * rate;
        } else {
            price = 1000;//default price if google distance matrix api fails me
        }
     
       
    if (weatherdetail.temperature < 20 || 
        weatherdetail.desc.toLowerCase().includes('heavy rain')|| 
        weatherdetail.desc.toLowerCase().includes('heavy snow') || 
        weatherdetail.desc.toLowerCase().includes('thunderstorm')||
        weatherdetail.desc.toLowerCase().includes('Patchy rain nearby')) {
        weatherdetail.desc = weatherdetail.desc + " (Bad weather)";
        price = price * 1.4;
        price_increment = price - price / 1.4;
        isBadWeather = true;
    }
    if(!isBadWeather){
    weatherdetail.desc = weatherdetail.desc + " (fair weather)";
    }
     const ticket = await ticketprice(title, description, ticket_status,start_location, end_location,price)
     if (!ticket.success){
        return res.status(500).json({message: "Internal server error"})
     }
    return res.status(200).json({price:`₦${price}`, location:weatherdetail.location, reason:weatherdetail.desc, expected_arrival_time:distance.duration, price_increment:`by ₦${price_increment.toFixed(2)}`});
    }
    catch(err){
        return res.json({message: err.message})
    }
}

module.exports = {getTicketPriceC};