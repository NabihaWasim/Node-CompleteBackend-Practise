//creating a server
const express=require("express");
//storing the server in app variable

//require multer to upload files into the server
const multer=require("multer");
const uploadfile = require("src/services/storage.service");
const postModel=require("src/model/post.model")

const app=express();
//middleware
app.use(express.json());

const upload=multer({storage:multer.memoryStorage()});

//api to create post in the backend server
app.post("/create-post", upload.single("image"),async(req,res)=>{
    console.log(req.body);
    const result=await uploadfile(req.file.buffer)
    const post =await postModel.create({
        image:result.url,
        caption:req.body.caption
    })
    return res.status(201).json({
        message:"Post created sucesess",
        post
    })
})

//to fetch post and caption from backend and to displayy on frontend
app.get("/post",async (req,res)=>{
    const post=await postModel.find();
    res.status(200).json({
        message:"Fectched success...",
        post
    })
})

//exporting the file so ther files can import it
module.exports=app;