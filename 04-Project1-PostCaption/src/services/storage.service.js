const {ImageKit}=require("@imagekit/nodejs");
const postModel = require("src/model/post.model");

const imagekit=new ImageKit({
    privateKey:process.env.IMAGE_PRIVATE_KEY
})

//Function to upload files in the serer
async function uploadfile(buffer){
    const result=await imagekit.files.upload({
        file:buffer.toString("base64"),
        fileName:"image.jpg"

    })
    return result;   
}



//export the functiobn so other fules like server and app can import it
module.exports=uploadfile;