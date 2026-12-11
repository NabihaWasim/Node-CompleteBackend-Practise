//npm i express => to install package of express

const express=require('express');
//step:1 created the server but not started yet 

const app=express();
//step:2 stored the server in an app variable, (calling the express)
//instance of server is created and it stored in app variable 

app.get("/",(req,res)=>{
    res.send("Helliiiooo");
})
//step:4 if by using /api we send any request give me response as helloo on the server

app.get("/about",(req,res)=>{
    //it will get print in terminal to assure server is running
    console.log("Server is running")
})