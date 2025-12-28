# Ticket Pricing API

Ticket Pricing API is a RESTful service built with **Node.js** and **Express** that calculates ticket prices based on **distance** and **weather conditions**. It uses the **Google Distance Matrix API** to determine travel distance, and adjusts the price dynamically if there is adverse weather.  

This API is designed for transportation or event ticketing platforms that need **automated, context-aware pricing**.

---

## Features

- Calculate base ticket prices using travel distance  
- Adjust ticket prices automatically based on weather conditions  
- Expose a simple REST API for easy integration  
- Return JSON responses suitable for web and mobile clients  
- Lightweight and fast, with minimal dependencies  

---

## Technologies Used

- Node.js  
- Express.js  
- MySQL (for storing ticket or route data)  
- Google Distance Matrix API  
- Axios / Fetch (for calling external APIs like Google Maps / Weather API)  
- JSON for API responses  

---

## Installation and Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/ticket-pricing-api.git
2. Navigate into the project folder
3. Install dependencies:
   ```bash
   npm install
4. Set up environment variables:
   GOOGLE_API_KEY → Your Google Distance Matrix API key

   DB_HOST, DB_USER, DB_PASSWORD, DB_NAME → MySQL database credentials
   (create a .env file at the project root)
5. Start the server:
   ```bash
   npm start
6. Access the API at:
   ```bash
   http://localhost:3000/getticket

## Author
Anagwonye Eva Adaezeora

   
