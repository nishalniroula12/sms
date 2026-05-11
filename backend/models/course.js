import mongoose from 'mongoose' 


const coursemodel = new mongoose.Schema({
    name:{
        type:String,
        default:""
    },
    duration:{
        type:String,

    },
    description:{
        type:String,
    },
    fee:{
        type:Number,
        require:true

    },
},{
    timestamps:true
})
const Courses =mongoose.model("Course", coursemodel)
export default Courses