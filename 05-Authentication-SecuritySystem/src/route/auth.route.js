//auth.controller.js mein humne registerUser function banaya tha. Ab routes file us 
//function ko URL ke saath connect karegi.

const express=require("express");

const authController=require("../controller/auth.controller");
//Controller file mein function likha hai(registeruser). Routes file mein us function ko use kar rahe hain.


const router=express.Router();


router.post("/register",authController.registerUser)


//api to test and get cookies which has token
router.get("/test",(req,res)=>{
    console.log("COOKIES:",res.cookies);
    res.json({
        message:"Test route",
        cookies:req.cookies
    })

})

module.exports=router;