const mongoose=require("mongoose");
const express=require("express");

const musicSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    music:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"music"  
    }],
    artist:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"spotify",
        required:true
    }]
})

const albumModel=mongoose.model("album",albumModel);

module.exports=albumModel;
