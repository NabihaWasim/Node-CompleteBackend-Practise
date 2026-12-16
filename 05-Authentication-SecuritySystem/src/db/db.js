const mongoose=require("mongoose");

async function connectDB(){
    try{
        console.log("Connecting in process")
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Database Connected Succesfullly..")

    }catch(error){
        console.log(error.message,"Not connected")
    }
}


module.exports=connectDB;