let mongoose=require("mongoose")


let userSchema=mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    mobile:{
        type:String,
        required:true
    },
    address:{
        type:String,
        required:true
    },
    image:{
        type:String,
        default:"default.png"
    },
    password:{
        type:String,
        required:true
    },
     status:{
        type:Boolean,
        default:true
    },
    date:{
        type:Date,
        default:Date.now
    }
})

let authModel=mongoose.model("user",userSchema)
module.exports=authModel