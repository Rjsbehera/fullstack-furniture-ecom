const mongoose = require("mongoose")

const productSchema = mongoose.Schema({
    name: {
        type: String,
        required: [true, "please fill the name"],
        minLength: [2, "please fill at least 2 character"],
        maxLength: [100, "you could fill 100 character"]
    },
    parent: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "category"
    },
    subcategory: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "subcategory"
    },
    subsubcategory: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "subSubCategory"
    },
    materials: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "material"
        }
    ],
    colors: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "color"
        }
    ],
    producttype:{
        type:String,
        enum:["Featured","New Arrival","Onsale"]
    },
    bestselling:{
        type:Boolean,
        enum:[true,false]
    },
    actualprice:{
        type:Number
    },
    salesprice:{
        type:Number
    },
    stocks:{
        type:Number
    },
    order: {
        type: Number,
        required: [true, "order is required"],
    },
    description:String,
    image:String,
    backimage:String,
    gallery:Array,
    status: {
        type: Boolean,
        default: true
    },
    date: {
        type: Date,
        default: Date.now
    }
}
)

const productModel = mongoose.model("product", productSchema)
module.exports = productModel