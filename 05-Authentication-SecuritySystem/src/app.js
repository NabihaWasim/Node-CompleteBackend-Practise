const express=require("express");
const cookieParser=require("cookie-parser")
//importing package cookie parser so that token generated is stored in cookie storage

const app=express();


const authRouter = require("./route/auth.route");
//we have used authRouter in app file which has acess of routes file


app.use(express.json());
//middleware use 
app.use(cookieParser());
//using middlewar->cookie-parser so that our server can access our cookie storage

app.use("/api/auth", authRouter);
//prefix to use with /register api
//example : localhost:3000/api/auth/register


//we will not generate apis in app file
//all the api's will be created in route file and their log will also be in 
//separte file auth.controller

module.exports=app;