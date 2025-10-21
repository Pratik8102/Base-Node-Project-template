const express  = require('express')
const {ServerConfig,Logger}   = require('./config')
const app=express();

const apiRoutes=require('./routes');

app.use('/api',apiRoutes);


app.listen(ServerConfig.port, ()=>{
    console.log(`Server is running on port ${ServerConfig.port}`)
    Logger.info("messages successfulyys stawrted the server","root",{});
})