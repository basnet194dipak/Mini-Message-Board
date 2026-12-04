import { Router } from "express";
import {addMessages} from "../db.js";

const newRouter = Router();

newRouter.get("/",(req, res)=>{
    res.render("form")
    // res.send("Hello")
})

newRouter.post("/", (req,res)=>{
    const data = req.body
    const name = data.name
    const message = data.message
    addMessages(message, name)

    res.redirect("/")
})

export default newRouter