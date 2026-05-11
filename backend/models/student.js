import mongoose from 'mongoose'

 const studentmodel =new mongoose.Schema({
    name:{
        type:String,
        default:''
    },
    course:{
        type:mongoose.Schema.ObjectId,
        ref:'Course'
    
    },
    teacher:{
        type:mongoose.Schema.ObjectId,
        ref:'Teacher'
    },
    email:{
        type:String,
        default:""
    },
    mobile:{
        type:Number,

    },

 },{
    timestamps:true
 })
 const Students=mongoose.model('student',studentmodel)
 export default Students