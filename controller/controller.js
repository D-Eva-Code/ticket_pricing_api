const { getCurrentWeather, ticketprice, getpassengerandticketdetails } = require('../model/api');
const { getDistanceInKm } = require('../model/distanceapi');
const {readfilecontent} = require('../readfile/readfile');
const  generatePDF  = require('../readfile/pdf');
const path = require('path');
const fs = require('fs');

async function getTicketPriceC(req, res){
    try{
   let {title, description, ticket_status, start_location, end_location, passenger_id} = req.body;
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
     const ticket = await ticketprice(title, description, ticket_status,start_location, end_location,price,passenger_id);
     if (!ticket.success){
        return res.status(500).json({message: "Internal server error"})
     }
    return res.status(200).json({price:`₦${price}`, location:weatherdetail.location, reason:weatherdetail.desc, expected_arrival_time:distance.duration, price_increment:`by ₦${price_increment.toFixed(2)}`});
    }
    catch(err){
        return res.json({message: err.message})
    }
}

async function getAllPassengerAndTicketDetailsC(req, res){
    try{
        const data = await getpassengerandticketdetails();
        const weatherdetail = await getCurrentWeather(data.end_location);
        const tempinfo = weatherdetail.desc;
        const htmlcontent = readfilecontent({...data, weather: tempinfo});

    const filename = `ticket_${Date.now()}.pdf`;

    const pdfPath = await generatePDF(htmlcontent, filename); // generates and saves the PDF
   return res.status(201).json({ 
            message: "Ticket generated successfully.",
            filename: filename,
            download_url: `/download-ticket/${filename}` // Provide the link
        });
    
        
      
    }
    catch(err){
        return res.status(500).json({message: err.message})
       
    }
     
}
// getAllPassengerAndTicketDetailsC();

async function downloadTicketC(req, res){
    const filename = req.params.filename;
    
    const filePath = path.join(__dirname, '../tickets', filename);

    try {
        
        if (!fs.existsSync(filePath)) {
            throw new Error('File does not exist');
        }
        
        //If the file exists, use res.download() to send it to the user
        res.download(filePath, (err) => {
            if (err) {
                // Handle download errors
                console.error("Download Error:", err);
                return res.status(500).json({ message: "Could not download the file." });
            }
        });

    } catch (err) {
      
        console.log(`File not found: ${filename}`);
        return res.status(404).json({ message: "Ticket file not found." });
    }
}

module.exports = {getTicketPriceC, getAllPassengerAndTicketDetailsC, downloadTicketC};