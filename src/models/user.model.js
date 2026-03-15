import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    userName:{
        type: String,
        unique: [true , "username already taken"],
        required: true
    },
    email:{
        type: String,
        unique: [true,"Account already exist with this email"],
        required: true
    },
    password:{
        type: String,
        require: true,

    }
})


const userModel = mongoose.model("user" , userSchema)

export default userModel