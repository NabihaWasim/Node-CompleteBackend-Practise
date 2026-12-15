const mongoose=require("mongoose");
//requiring mongoose


//yuserSchema tell whatkind of fields will be there in the database and what will be the rules
const userSchema=new mongoose.Schema({
    username:{
        type:String,
        required:true
    },
    email:{
        type:String,
        unique:true   //now user cannot create account with same email address..
    },
    password:String
})
//basic structure of the database. User Schema is like blueprint of the house and userModel is like making of
//house and managing it





//now on the basis of userSchema a model is created in which actions will be performed
const userModel=mongoose.model("authorization",userSchema);
/*converting into a complete model
Second argument: userSchema This tells Mongoose:
"Use this schema as the structure for this model."
"Create a model named authorization using the structure defined in userSchema."

These methods helps us perform CRUD operations.
userModel.create()
userModel.find()
userModel.findOne()
userModel.findById()
userModel.updateOne()
userModel.deleteOne()
*/

module.exports=userModel;

