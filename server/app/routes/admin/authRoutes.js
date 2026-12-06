let express=require("express")
let authRoute=express.Router()

let multer=require("multer")
const authController = require("../../controller/adimin/authController")

// halp acces multer
// let uploads=multer({dest:"uploads/category"})

// full access multer
const storage=multer.diskStorage(
    {
        destination:(req,file,cb)=>{
            cb(null,"uploads/admin")
        },
        filename:(req,file,cb)=>{
            cb(null,Date.now()+file.originalname)
        }
    }
)

let uploads=multer({storage:storage})

//http://localhost:8000/admin/auth/login
authRoute.post('/login',authController.login)
//http://localhost:8000/admin/auth/change-password
authRoute.put('/change-password',authController.changePassword)
//http://localhost:8000/admin/auth/update-profile
authRoute.put('/update-profile/:id',uploads.single('image'),authController.updateProfile)



//http://localhost:8000/admin/login
// authRoute.post("/login",(req,res)=>{
//     res.send(
//         {
//             status:true,
//             msg:"Login Done"
//         }
//     )
// })

// //http://localhost:8000/admin/change-password
// authRoute.post("/change-password",(req,res)=>{
//     res.send(
//         {
//             status:true,
//             msg:"change-password"
//         }
//     )
// })

// //http://localhost:8000/admin/Forgot-password
// authRoute.post("/Forgot-password",(req,res)=>{
//     res.send(
//         {
//             status:true,
//             msg:"Forgot-password"
//         }
//     )
// })

// //http://localhost:8000/admin/reset-password
// authRoute.post("/reset-password",(req,res)=>{
//     res.send(
//         {
//             status:true,
//             msg:"reset-password"
//         }
//     )
// })

module.exports=authRoute