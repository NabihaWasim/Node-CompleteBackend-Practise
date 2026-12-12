const express=require("express");
//creating server
//but will not run the server on the same file
const app=express();

app.use(express.json())
//using middlewareto  accept the response in json format from frontend or postman

const notes=[];
// title,description ,user will enter data into the empty array using
// crud operations then delete and update

app.post("/notes",(req,res)=>{
    // post api i.e /notes => to send data to the backend
    //we will use postman as frontend in json fromat 
    //console.log(req.body); data will be pushed in empty notes array
    notes.push(req.body);
    res.status(201).json({
        message:"Notes created successfully"
    })
    //data of user will  come into the request body


//to view the notes in the fronend we use get method
 app.get("/notes",(req,res)=>{
    res.status(200).json({ 
        //to fetch note from frontend into the backennd
        message:"Notes fetched succesfully",
        notes:notes
    })
 }) 

 //to delete a note we will use app.delete and /api then /:index 
 app.delete("/notes/:index",(req,res)=>{
    const index=req.params.index;
    delete notes[index];
    //index number will be guven in frontend and adress will be used localhost:3000/notes/2 ya 3 any index
    res.status(200).json({
        message:"Deleted successfully"
    })
})

//to update the record in the server
app.patch("/notes/:index",(req,res)=>{
    const index=req.params.index;
    const description=req.body.description;
    //to update the description in the notes
    //if we wanna update title give the same lines for title as well

    notes[index].description=description;
    res.status(200).json({
        message:"Updated success"
    })
})
})
module.exports=app;