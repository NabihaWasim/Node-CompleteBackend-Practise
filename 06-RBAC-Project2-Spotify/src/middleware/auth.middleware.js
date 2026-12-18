require("dotenv").config();
//we will verify the tokenn in this file so we need jsonwebtoen package
const jwt=require("jsonwebtoken");


async function authArtist(req,res,next){
    //function which will check if user has token and is correrct to proceed furthur in application
    //it contains 3 parameters => req res and next.

    const token=req.cookies.token;
    //take out token from the cookies for its several operation
    if(!token){
        return res.status(401).json({
            message:"You are unauthorized (you have no token)"
        })
    }
    try{
        //if user has token verify if token is correct
        const correct=jwt.verify(token,process.env.SECRET_KEY);

        //if corect now chek if role is of artist to create music and albums
        if(correct.role!=="artist"){
            return res.status(403).json({
                message:"You are forbidden to move ahead due to user role only"
            })
        }
    }catch(error){
        console.log("CAnnot check,token incorrect");
        return res.status(500).json({
            message:"Failed",
            error:error.message
            
        })
    }

    req.user=correct;

    //move to the next (very important)
    next();
}


async function authUser(req,res,next){
    const token=req.cookies.token;
    if(!token){
        return res.status(401).json({
            message:"Unauthoried, no token"
        })
    }
    try{
        const correct=jwt.verify(token,process.env.SECRET_KEY)
        if(correct.role!=="user"){
            return res.status(403).json({
            message:"Forbidden to fetch music"
            })
        }
    }catch(error){
        return res.status(500).json({
            mesaage:"Failed",
            error:error.message
        })
    }
    next();
    
}

module.exports={authArtist,authUser};