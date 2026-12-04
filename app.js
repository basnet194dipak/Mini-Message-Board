import express from "express"
import dotenv from "dotenv"
import { messages } from "./db.js"
import path from "node:path"

import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


dotenv.config()

const app = express()


// app.js
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");


app.get("/", (req, res)=>{
    console.log(messages)
    res.render("index", {message: messages})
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