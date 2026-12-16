const express=require("express")
const authController=require("../controller/auth.controller");

const router=express.Router();

route.post("/create-post",(req,res)=>{
    const token=req.cookies.token

    /*check if user is registered then only he can create post
    registered users have token which is generated at the time of login or register,if cookie contains that
    token then only user can create post*/
    if(!token){
        return res.status(401).json({
            message:"unauthorized user"
        })
    }

    /*Now when cookie contains a token then check if token which is stored is correct or not
    using jwt.verify jsonwebtoken package allows matching and verification of tokens and if token is verified
    store it in an object then display that object, your token id will also be displayed in server
    */
   const decoded=jwt.verify(token.process.env.JWT_SECRET);
   console.log(decoded);

     

})