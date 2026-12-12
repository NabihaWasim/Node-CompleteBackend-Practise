require('dotenv').config();

//starting the server in server file,separate from app file
const app=require("./src/app");

const connectDB = require("./src/db/db");
connectDB()

//start server on port 3000
app.listen(3000,()=>{
    //message to print if server is successfully running
    console.log("Server is running");
})