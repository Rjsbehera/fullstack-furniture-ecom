let express=require("express");
const mongoose = require('mongoose');
let cors=require("cors")
require("dotenv").config();
const adminRoutes = require("./app/routes/admin/adminRoutes");
const checkToken = require("./app/middleware/checkToken");
const webRoutes = require("./app/routes/web/webRoutes");
let app=express()
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use("/uploads/category",express.static("uploads/category"))
app.use("/uploads/subcategory",express.static("uploads/subcategory"))
app.use("/uploads/subsubcategory",express.static("uploads/subsubcategory"))
app.use("/uploads/product",express.static("uploads/product"))
app.use("/uploads/slider",express.static("uploads/slider"))
app.use("/uploads/admin",express.static("uploads/admin"))


// app.use(checkToken)
app.use("/admin",adminRoutes)
app.use("/web",webRoutes)

<<<<<<< HEAD
  const dbName = process.env.DBNAME || 'furniture'
  mongoose.connect(`mongodb://127.0.0.1:27017/${dbName}`)
  .then(() => console.log(`Connected to MongoDB database: ${dbName}`))
  .catch((error) => console.error('MongoDB connection failed:', error.message));
=======
  // const dbName=process.env.DBNAME
   mongoose.connect(`mongodb://127.0.0.1:27017/${process.env.DBNAME}`)
  .then((res) => console.log('Connected!'));
>>>>>>> d424ac2d06387de96ec7dec6c24409d2e5eab7a4
  app.listen("8000",()=>{
    console.log("Server Start")
})