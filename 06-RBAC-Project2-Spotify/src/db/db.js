const mongoose=require("mongoose");
//importing mongoose package to make a database

async function connectDB(){
    //function to create database
    try{
        console.log("connecting.....")
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Datbase is connected")
        
    }catch(err){
        console.log("Cannot connect",err.message);
    }
}


module.exports=connectDB;
//exporting the function so server can connect databse and other files can access db file 