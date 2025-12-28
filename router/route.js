// route.js
const {getTicketPriceC, getAllPassengerAndTicketDetailsC, downloadTicketC} = require('../controller/controller')
const express = require('express');
const app = express();

app.use(express.json());

app.post('/getticket', getTicketPriceC); // Calculates price
app.post('/generate-ticket', getAllPassengerAndTicketDetailsC); // Generates and saves the PDF, returns download link


app.get('/download-ticket/:filename', downloadTicketC); 

app.listen(3000, ()=>{
    console.log("server running on port 3000")
})