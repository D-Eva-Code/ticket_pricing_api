const {getTicketPriceC} = require('../controller/controller')
const express = require('express');
const app = express();

app.use(express.json());

app.post('/getticket', getTicketPriceC)

app.listen(3000, ()=>{
    console.log("server running on port 3000")
})