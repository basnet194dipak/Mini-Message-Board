import { Router } from "express";
import { messages } from "../db.js";

const indexRouter = Router();
indexRouter.get("/", (req, res)=>{
    console.log(messages)
    res.render("index", {message: messages})
})

export default indexRouter;