let mongoose=require("mongoose")

let adminSchema=mongoose.Schema({
     name:{
        type:String,
        // required:true
        default:'John'
    },
    email:{
        type:String,
        required:true
    },
    mobile:{
        type:Number,
        // required:true
        default:'0987654321'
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

let adminAuthModel=mongoose.model("admin",adminSchema)
module.exports=adminAuthModel