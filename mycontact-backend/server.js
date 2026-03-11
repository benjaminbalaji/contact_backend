// we need use express library for crud operations and set up the server "npm i express"
const express = require('express');    
const app = express();

// importing the middleware from other folder and this is error middleware
// error middleware works after the route getting the request
const { errHandler } = require('./middleware/errorHandler');

// connecting the db we use mongoose here(mongodb atlas)
const connectdb = require('./db/mongo');
connectdb(); //function for that gonna happen when server starts


// const PORT = 1678;
// we store port information in another file  for safety
// and get it via dotenv.config() and getting it via process.env.PORT if that not works 1678 gonna work
const dotenv = require('dotenv').config(); 
const PORT = process.env.PORT || 1678;

// this is a inbuilt middleware where used for allowing the json request to be read
// and it is a normal middleware as we use before the routes gets the request unlike errHandler middleware
app.use(express.json());
// these are the routes applied into a middleware 
app.use("/api/contacts", require("./routes/contactRoutes"))
app.use("/api/users", require("./routes/userRoutes"))
app.use(errHandler);

//this is the actual server when it is working it will console the information
app.listen(PORT, ()=>{
    console.log(`${PORT} is running`)
});