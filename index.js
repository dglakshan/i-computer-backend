import express from "express";
import mongoose from "mongoose";
import userRouter from "./Routers/userRouter.js";
import authorizeUser from "./lib/jwtMidleware.js"
import productRouter from "./Routers/productRouter.js";

const mongoUrl = "mongodb+srv://admin:123Mu@cluster0.iqxej70.mongodb.net/?appName=Cluster0"

const app = express()
app.use(express.json())
app.use(authorizeUser)

app.use("/users",userRouter)
app.use("/product",productRouter)

mongoose.connect(mongoUrl).then(
    ()=>{console.log("Connected to mongoDB")}
).catch(
    ()=>{console.log("Error connecting to mongoDB")}
)

function start(){
    console.log("Server started on port 3008")
}

app.listen(3008,start)


