const mongoose=require("mongoose")

const sliderSchema= mongoose.Schema({
    title:{
        type:String,
        required:[true,"please fill the name"],
        minLength:[2,"please fill at least 2 character"],
        maxLength:[100,"you could fill 100 character"]
    },
    image:{
        type:String,
        required:[true,"please fill select file"]
    },
    order:{
       type:Number,
       required:[true,"order is required"],
    },
    status:{
        type:Boolean,
        default:true
    },
    date:{
        type:Date,
        default:Date.now
    }
}
)

const sliderModel=mongoose.model("slider",sliderSchema)
module.exports=sliderModel