import { Router } from "express";
import { ViewIndex } from "../controller/indexController.js";
const indexRouter = Router();
indexRouter.get("/",ViewIndex)
export default indexRouter;