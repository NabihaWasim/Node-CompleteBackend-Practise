/*
Contoller folder will contain files which will contain the logiv of the api. Such as register api
created in route file will have the logic in my controller file kind of controller file is having control
of api and functionn to register and all..
this file will contain token creation and storing token
*/

const userModel=require("../model/user.model");
//importing model file because we will use the scehmea and model we created in model file to register 
//user and authroization and all
const jwt=require("jsonwebtoken");
const bcrypt=require("bcryptjs")


async function registerUser(req,res){
    const{username,email,password,role='user'}=req.body;

    const isUserAlreadyExist=await userModel.findOne({
        $or:[
            {username},{email}
        ]
    })
    //serach username and email  in the model if it alredy has use $or [] to look for martches in the stored req.body
    if(isUserAlreadyExist){
        console.log("User already exist");
        return res.status(409).json({
            message:"USer already exist"
        })
    }

    //hashing the password now using bcrypt package
    const hash=await bcrypt.hash(password,10)
    //10 => is a salt it is just a number it delays the attack we can give amny number also it adds random number at the end
    //of the hashed password. password which is hashed cannot be converted into normal text by hackers

    
    const user=await userModel.create({
        username,
        email,
        password:hash,
        role
    })
    //if user is new now create and register a user which will contain these stuff

    //now we will create token for that require jsonwebtoken and install package
    const token=jwt.sign({
        id:user._id,
        role:user.role,
    },process.env.SECRET_KEY)
    //token created by unique and secret key ,role can also be used
    

    res.cookie("token",token)//token is stored in cookie as response

    res.status(201).json({
        message:"User registred successfully",
        user:{
            id:user._id,
            username:user.username,
            emial:user.email,
            password:user.password,
            role:user.role
        } //user data will be displayed on the panel with message if user is registred sucessfully
    }) 
}


//a function to login a user ugin any one credentials(username or email)
async function loginUser(req,res){
    const{username,email,password}=req.body;

    const user=await userModel.findOne({
        $or:[{username},{email}]
    })  //search for username or either email in the model databse data saved

    if(!user){  //if user is not found qith either of email amd username send respomse wrong credentials
        return res.status(401).json({
            message:"Wrong Credentials"
        })
    }

    //check if password entered by user is correct or not using bcrypt.compare. Password entered by user 
    //is also hashed and then it is compared if it mached the stored hash password
    const isPasswordValid=await bcrypt.compare(password,user.password);

    if(!isPasswordValid){
        return res.status(401).json({
            message:"Incorrect Password"
        })
    }

    //if user logged in sucessfully then generate a token then display its details
    const token=jwt.sign({id:user._id,role:user.role},process.env.SECRET_KEY)

    //send the token as response to the user
    res.cookie("token",token);

    res.status(200).json({
        message:"user logged in successfully",
        user:{
            id:user._id,
            username:user.username,
            email:user.email,
            role:user.role
        }
    })
}


//function to log out user
async function logout(req,res){
    res.clearCookie("token")
    res.status(200).json({message:"User log out successfully"})
}


//now we will export our registre User and loginUser as an object so other fils can access it
module.exports={registerUser,loginUser,logout}
