const express  = require('express')
const app = express();
const   PORT = 3000;
const connection = require('./connection')

// mongo connection
connection();


app.listen(PORT,()=>{
    console.log("connected to port `${PORT}` ")
})