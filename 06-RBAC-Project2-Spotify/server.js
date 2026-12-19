require("dotenv").config();
//access to env files

const app=require("./src/app");
//importing app file to start server

const connectDB=require("./src/db/db");
//importing function of connecting databse to the server file 

connectDB();
//calling the function


app.listen(3000,()=>{
    console.log("server is running on port 3000..")
})
//started the server