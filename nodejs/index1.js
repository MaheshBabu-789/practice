const express=require("express");
const app=express();
const port=5000;
app.get("/",(req,res)=>{
    res.send("hi im Mahesh babu");

})
app.get("/apple",(req,res)=>{
    res.send("apple is red in  color");
})
app.listen(port,()=>{
    console.log("server is running on port 5000");
})