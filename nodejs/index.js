/*const os=require("os");
console.log(os.type());
console.log(os.version());
console.log(os.freemem());
console.log(os.cpus());

const path=require("path");
console.log(path.dirname(__filename));
console.log(path.basename(__filename));
console.log(path.extname(__filename));
console.log(path.parse(__filename));
*/
//const fs=require("fs");
/*fs.readFile("demo.txt","utf-8",(err,data)=>{
    if(err){
        console.log(err);
    }
    else{
        console.log(data);
    }
})
fs.writeFile("demo2.txt","utf-8",(err)=>{
    if(err){
        console.log(err);
    }
    else{
        console.log("file created");
    }
})
fs.rename("demo2.txt","demo3.txt",err=>{
    if(err){
        console.log(err);
    }
    else{
        console.log("filename changed");
    }
})

fs.unlink("demo.txt",err=>{
    if(err){
        console.log(err);
    }
    else{
        console.log("file deleted");
    }
})
*/

const http=require("http");
const server = http.createServer((req,res)=>{
    res.write("hi i am Mahesh Babu");
    res.end();
})
server.listen(5000);
