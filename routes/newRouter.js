import { Router } from "express";
import { NewMessageController } from "../controller/newMessageController.js";

const newRouter = Router();

newRouter.get("/",(req, res)=>{
    res.render("form")
    // res.send("Hello")
})

newRouter.post("/", NewMessageController)

export default newRouter