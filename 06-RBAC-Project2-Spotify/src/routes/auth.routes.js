/*
Auth folder will contains api that will be used by the user. Auth.route will have api where
registeration,login,logout will take place. And post or create or work (any name).route will contain
api with whivh user will do theeir work such as create post update delete fetch data..

route => "When a particular request comes to this URL with this HTTP method, what should I do?".
Router(); => A Router is an object that groups related routes together.
*/

const express=require("express");
//importing express

const router=express.Router();
//installing router which is a function provided by the express
//express.Router() → Creates a mini-router for a particular feature.

const authController=require("../contoller/auth.controller");
//importing our registered user so we can implemet our API on it

router.post("/register",authController.registerUser)
//API for registeration of user

router.post("/login",authController.loginUser)
//API for login of user 





module.exports=router;
//exporting router so app.js can access it