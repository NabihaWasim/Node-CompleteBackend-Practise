require("dotenv").config();
//env files package requiring

const app=require("./Backend/node_modules/src/app");
//importing the app.js file

const connectDB=require("./Backend/node_modules/src/db/db");
connectDB(); //starting the fucntion



app.listen(3000,()=>{
    console.log("SERVER IS RUNNING ON PORT 3000")
})