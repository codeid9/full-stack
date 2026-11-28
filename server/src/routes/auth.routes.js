import { userRegister } from "../controller/auth.controller.js";
import { Router } from "express";

const authRouter = Router();

authRouter.post("/register", userRegister);

export default authRouter;
