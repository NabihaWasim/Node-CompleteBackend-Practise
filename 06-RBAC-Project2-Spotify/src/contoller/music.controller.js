const musicModel=require("../model/music.model");
//this schema and model will be used to make functions to generate musics
const albumModel=require("../model/album.model");
//this schema and model will be used to make functions to generate albyms of that particular artist
const {uploadFile}=require("../storage/storage.service")
//to import the function 
const jwt=require("jsonwebtoken");
//jwt for the verification of token


async function musicMake(req,res){
    //after login check if user has token to move forward in application
    const token=req.cookies.token;  //look for token in cookies

    
    
    //if user has token verify it if it correct using jwt.verify
   
        const correct=jwt.verify(token,process.env.SECRET_KEY)
        //after verification of token now check if user is artist or not

       

    //if user has token => token is correct => user role registered is artist => user can create music

    //music ke ander kya kya cheezein aayeingi that are title and file
    const {title}=req.body;
    const file=req.file;

    const result=await uploadFile(file.buffer.toString("base64"));



    //create the music
    const music=await musicModel.create({
        URI:result.url,
        title:title,
        artist:correct.id
    })

    //display the created music with other credentials
    res.status(201).json({
        message:"Music created by the artist",
        music:{
            id:music._id,
            uri:music.uri,
            title:music.title,
            artist:music.title
        }
    })
    }
    

//function to  create album 
async function albumMake(req,res){


    //look for the token from the cookies storage
    const token=req.cookies.token;

        // titla and music id will be required in the body of postman
        const {title,music}=req.body;

        const album=await albumModel.create({
            title:title,
            artist:correct.id,
            music:music
        })

        res.status(201).json({
            message:"Album generated successfully",
            album:{
                id:album._id,
                title:album.title,
                artist:album.artist,
                music:album.music
            }
        })

}
        

async function getAllMusic(req,res){
    const musics=await musicModel.find()
    .populate("artist")
    .skip(1)  //fist song will be skipped  (these are just for expreminent)
    .limit(2)   //at one time only two musics will be loaded 
    //by using populate after find() i can get artist details instead of only id
        res.status(200).json({
            message:"All musics fetched",
            musics:musics
        })
    
}

module.exports={musicMake,albumMake,getAllMusic}