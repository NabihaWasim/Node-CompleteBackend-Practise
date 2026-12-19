/*
Creating a server,using middleware are inside app.js file
*/ 

const express=require("express");
//creating the server
const cookie=require("cookie-parser");
//cookie is a storage where tokens are stored and server can directly access it
const authRoute=require("../src/routes/auth.routes");
//requiring route file
const musicRoute=require("../src/routes/music.routes")


const app=express();
//storing the server in app variable

app.use(express.json());
//middleware
app.use(cookie());
//middleware to have acess of cookie storage


app.use("/api/auth",authRoute);
//use prefix /api/auth when authorizing
app.use("/api/music",musicRoute);


module.exports=app;
//exporting app file to give its access to other files