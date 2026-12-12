const mongoose=require("mongoose");
//required mongoose into the file

//before sending data tp the database from the  server we need to explain the schema of the 
//data to the database by using noteschema
//we use schema for it

const noteSchema=new mongoose.Schema({
    title:String,
    description:String
})

//now create a model
const noteModel=mongoose.model("note",noteSchema)
// note -> the api we wanna use
//noteSchema -> the schema in which we wanna store our data into the backend
//any operation we wanna perform into the backend such as CRUD operations we need to build a noteModel


//export the noteModel
module.exports=noteModel;