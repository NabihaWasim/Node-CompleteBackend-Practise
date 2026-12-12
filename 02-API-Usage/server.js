const app=require('./src/app');
//it is instance of server, in this file express server will be started

app.listen(3000,()=>{
    console.log("server is running");
})

/*
  POST => to enter data into server
  GET => to retreive the data from the server
  PATCH => to update the stored data
  DELETE => to delete the stored data

  these all http methods are used into the postman-a tool to test backend working before
  connecting it to the frontend.

*/