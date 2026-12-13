const mongoose=require("mongoose");
//requiring the package of mongoose

async function connectDB(){
    try{
        //link of the database
        await mongoose.connect(process.env.MONGODB_URI)
        console.log("Database is connected to the backend")
    }catch(err){
        console.log("error",err.message);
    }
}



module.exports=connectDB;