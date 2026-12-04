import express from "express"
import dotenv from "dotenv"
import path from "node:path"

import { fileURLToPath } from "node:url";

import indexRouter from "./routes/indexRouter.js";
import NewRouter from "./routes/newRouter.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


dotenv.config()

const app = express()


// app.js
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");


// static content 
// app.js
const assetsPath = path.join(__dirname, "public");
app.use(express.static(assetsPath));


app.use(express.urlencoded({ extended: true }));



app.use("/new",NewRouter)
app.use("/",indexRouter)




const PORT = process.env.PORT || 3000

app.listen(PORT,(err)=>{
    if (!err)
    {
        console.log(`The server is listening on port ${PORT}`)
    }
})