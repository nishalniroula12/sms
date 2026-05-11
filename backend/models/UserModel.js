import mongoose from "mongoose";

export const usermodel =new mongoose.Schema({
    username:{
        type:String,
    },
    password:{
    type:String,

    },
    email:{
        type:String,

    }

})
const Users =mongoose.model("User", usermodel)
export default Users;