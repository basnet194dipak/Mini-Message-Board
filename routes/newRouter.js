import { Router } from "express";

const newRouter = Router();

newRouter.get("/",(req, res)=>{
    res.render("form")
    // res.send("Hello")
})

newRouter.post("/", (req,res)=>{
    const data = req.body
    const name = data.name
    const message = data.message
    console.log(name)
    console.log(message)
})

export default newRouter