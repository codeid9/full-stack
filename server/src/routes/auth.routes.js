import { userLogin, userRegister } from "../controller/auth.controller.js";
import { Router } from "express";

const authRouter = Router();

authRouter.post("/register", userRegister);
authRouter.post("/login", userLogin);
export default authRouter;
