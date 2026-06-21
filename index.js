const express=require('express')
const http=require('http')
const path=require('path')
require('dotenv').config()
const {Server}=require("socket.io")
const app=express()
const server=http.createServer(app)

const io=new Server(server)

io.on('connection',(socket)=>{
    console.log('A new User has connected ',socket.id)
    socket.on('user-message',(message)=>{
        console.log("A new user Message",message)
        io.emit('message',message)
    })
})
app.use(express.static(path.resolve('./public')))

app.get('/',(req,res)=>{
    return res.sendFile('/public/index.html')
})
server.listen(process.env.PORT,()=>{
    console.log('server Started')
})