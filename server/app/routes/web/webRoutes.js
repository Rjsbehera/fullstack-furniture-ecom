let express=require("express")
const authRoute = require("./authRoute")
const orderRoutes = require("./orderRoutes")
let webRoutes=express.Router()


webRoutes.use("/auth",authRoute)
webRoutes.use("/order",orderRoutes) //Order Routes Call


module.exports=webRoutes