const { getCurrentWeather, ticketprice } = require('../model/api');


async function getTicketPriceC(req, res){
    try{
   let {title, description, ticket_status, start_location, end_location} = req.body;
    let weatherdetail = await getCurrentWeather(end_location);
        let price = 1000.00;
       
    if (weatherdetail.temperature < 30 || weatherdetail.desc === 'heavy rain'|| 
        weatherdetail.desc === 'heavy snow' || 
        weatherdetail.desc === 'thunderstorm' ){
        price = 1000.00 * 1.4;
    }
    
     const ticket = await ticketprice(title, description, ticket_status,start_location, end_location,price)
     if (!ticket.success){
        return res.status(500).json({message: "Internal server error"})
     }
    return res.status(200).json({price:price, location:weatherdetail.location, reason:weatherdetail.desc})
    }
    catch(err){
        return res.json({message: err.message})
    }
}

module.exports = {getTicketPriceC};