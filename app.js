import express from "express"
import dotenv from "dotenv"

dotenv.config()

const app = express()


app.get("/", (req, res)=>{
    res.send("this is index")
})

app.get("/new",(req, res)=>{
    res.send("Hello world")
})



const PORT = process.env.PORT || 3000

app.listen(PORT,(err)=>{
    if (!err)
    {
        console.log(`The server is listening on port ${PORT}`)
    }
})