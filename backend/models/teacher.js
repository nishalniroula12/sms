import mongoose from 'mongoose'

const teachermodel =new mongoose.Schema({
    name:{
        type:String,
    },
    course:{
        type:mongoose.Schema.ObjectId,
        ref:'Course'

    },
    email:{
        type:String
    },
    phone:{
        type:Number

    }
},{
    timestamps:true
})
const Teachers =mongoose.model('Teacher',teachermodel)

export default Teachers