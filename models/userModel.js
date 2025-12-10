import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        firstName : { 
            type : String,
            required : true,
        },
        lastName : { 
            type : String,
            required : true
        },
        email : {
            type : String,
            required : true,
            unique : true
        },
        password : {
            type : String,
            required : true,
        },
        mobile : {
            type : Number,
        },
        roll : {
            type : String,
            required : true,
            enum : ["admin","customer"],
            default : "customer"
        },
        isBlocked : {
            type : Boolean,
            default : false,
            required : true
        },
        image : {
            type : String,
            default : "C:\Users\pasin\OneDrive\Pictures\Camera Roll\images.png"
        },
        isEmailVerified : {
            type : Boolean
        }
    }
)

const User = mongoose.model("users",userSchema)
export default User