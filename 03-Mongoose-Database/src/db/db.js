const mongoose=require("mongoose");
//require mongoose into the db file

//function to connect database to the server
async function connectDB(){
    try{
        console.log("Connecting")
    await mongoose.connect(process.env.MONGODB_URI)
    console.log("Database connected successfully")

    }catch(error){
        console.log("error",error.message)
    }
    
}
//await -> connecting database to the serverwe will wait untill conection is sucessfull
//with await we use async 
//so anywhere where we have to wait must use await 
//such building connection through internet sending data to the backend use "await".

//mongoose is ver powerful it will check the database named halley into the cluster if not found it will
//automaticlly create a databse named halley and using await funcition it will wait untill connection
//is successfull. Always remeber with "await" we need to write async with it


//export the function using module
module.exports=connectDB
//with function name

