const express=require("express");
const { default: mongoose } = require("mongoose");


//music schema when user will post a music using uri from imagekit
const musicSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    URI:{
        type:String,
        required:true
    },
    artist:{
        type:mongoose.Schema.Types.ObjectId,   //here role is considred it he is artist look for his id
        ref:"spotify",   //pick the refrence from spotify named database
        required:true
    }
})


const musicModel=mongoose.model("music",musicSchema);
//using the structure of music schema create a new model in mongoose named music where music data will be storeed


module.exports=musicModel;
//export this model so files like conroller amnd auth can acess it to make functions