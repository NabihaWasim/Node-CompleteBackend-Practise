const mongoose=require("mongoose");
//importing mongoose package

const userSchema=new mongoose.Schema({
    username:{
        type:String,
        required:true,
        unique:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true,
        unique:true
    },
    role:{
        type:String,
        required:true,
        enum:["user","artist"],
        default:"user"
    }
})
//a complete structure of database is ready now we need to convert it into model where data will be stored

const userModel=mongoose.model("Spotify",userSchema);
//model will be created in database named 'Spotify' based on the structure of userSchema

module.exports=userModel;
//exporting model which we created so other files can access it

