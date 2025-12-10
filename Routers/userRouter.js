import express from "express"
import { createUserAsync, userLogin } from "../controllers/userController.js"

const userRouter = express.Router()

userRouter.post("/register",createUserAsync)
userRouter.post("/login",userLogin)

export default userRouter