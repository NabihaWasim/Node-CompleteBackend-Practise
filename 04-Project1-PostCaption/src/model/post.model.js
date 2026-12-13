const mongoose=require("mongoose");

//schema in which database will be created
const postSchema=new mongoose.Schema({
    image:String,
    caption:String
})

//name of the database 
const postModel=mongoose.model("post",postSchema);
//post => name of the database


module.exports=postModel;
