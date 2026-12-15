//auth.controller.js ka kaam hota hai user ke authentication-related requests 
//ko handle karna. Jaise Register, Login, Logout, etc

const userModel=require("../model/user.model");
//to utilise the schema we created as user model which had name,email,password

const jwt=require("jsonwebtoken");
//requiring json web token 

//a funtion to register a user
async function registerUser(req,res){
    const {username,email,password}=req.body; //Object Destructuring. using {..}
//we wont have to repeat const(req.body) for all three parametrs used in schema
//using {} destructing one req.body will receive the data and save in server


//check if email registered is uniquw if not give a message to user 
//search in model by findOne method and use email in searching
const isUserexist=await userModel.findOne({email})
if(isUserexist){
    return res.status(409).json({
        message:"User already exist"
    })
}


    const user=await userModel.create({
        username,email,password
    })

    const token=jwt.sign({
        id:user.id
    },process.env.JWT_SECRET)
    //this method will create a token for evrry user when sending request to server  
    //every token generated need unique id and secret key which can be downloaded from website

    res.cookie("mama",token);
    //in cookie storage a token named mama is storedb server can access it


    res.status(200).json({
        message:"User registered sucess",
        user,
        //token  but no here token will not be send it will be stored in cookie
    })
    //sending response when user is registered and with respsonse user data and 
    //toekn is also sended as response
}

module.exports={ registerUser}
//preparing to export the object registeruser