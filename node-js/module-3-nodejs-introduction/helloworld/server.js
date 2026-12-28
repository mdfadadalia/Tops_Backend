const http = require("http")
const server = http.createServer((req,res)=>{
    res.writeHead(200,{"content-type":"text/html"})
    res.end("<h1 align='center'>Hello MD!</h1>")
})

server.listen(3000,()=>{
    console.log("Server is running on url : http://127.0.0.1:3000");
})