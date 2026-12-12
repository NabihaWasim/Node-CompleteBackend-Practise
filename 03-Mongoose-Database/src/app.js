const express=require("express");
//creating the server
const app=express();
//storing the server into the app constant
//storing the instance of server into app
app.use(express.json());
//without middleware we cannot send data to the database or receive from fontend


const noteModel=require("./models/note.model");
//requiring the note model into the app file

//POST -> post api to create and store data into the databse name halley
app.post("/notes",async(req,res)=>{
    const data=req.body;
    await noteModel.create({
        title:data.title,
        description:data.description
    })
    //wait untill the data is created the mov forward so for that we have used await
    //with await comes async
    //wait kro jbb tkk mumbai ke server me data successfully store na ho jaye
    res.status(201).json({
        message:"data created successfully"
    })
})

//ti fetch data from databse we use get
app.get("/notes",async (req,res)=>{
    const notes=await noteModel.find();
    //find() returns all the dsata into the array 
    res.status(200).json({
        message:"Notes found successfullyy....",
        notes:notes
    })
})

//use of findOne()
app.get("/notesfind",async (req,res)=>{
    const notes=await noteModel.findOne({
        title:"HAlley_01"
    })
    res.status(200).json({
        message:"Found that data",
        notes:notes
    })
})

//to delete note through any id 
//findOneAndDelete then use _id:id
app.delete("/notes/:id",async (req,res)=>{
    const id=req.params.id;
    await noteModel.findOneAndDelete(
        {_id:id},
        {description:description}
    )
    res.status(200).json({
        message:"deleted succesfully"
    })
})

//to update a note in the database
//findOneAndUpdate 
app.patch("/notes/:id",async (req,res)=>{
    const id=req.params.id
    await noteModel.findOneAndUpdate({
        _id:id,
        description:description
    })
    res.status(200).json({
        message:"Upadated"
    })
})




module.exports=app;