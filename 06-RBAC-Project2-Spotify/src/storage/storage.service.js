const {ImageKit}=require('@imagekit/nodejs');


//console.log("ImageKit key loaded:", Boolean(process.env.PRIVATE_KEY), process.env.PRIVATE_KEY?.slice(0, 8));
//to start ImageClient
const uploadClient = new ImageKit({
  privateKey: process.env.PRIVATE_KEY // This is the default and can be omitted
}); 


//function to convert music into URL
async function uploadFile(file){
    const result=await uploadClient.files.upload({
        file,
        fileName:"music"+Date.now(),
        folder:"backend/music"
        //folder names where music files of artist will be stored
    })
    return result;
}


//export the uploadFile function to be used in controller 
module.exports={uploadFile};