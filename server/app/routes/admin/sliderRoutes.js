//company level work

let express=require("express")
let multer=require("multer")
const sliderController = require("../../controller/adimin/sliderController")
let sliderRoute=express.Router()


const storage = multer.diskStorage(
    {
        destination: (req, file, cb) => {
            cb(null, "uploads/slider")
        },
        filename: (req, file, cb) => {
            cb(null, Date.now() + file.originalname)
        }
    }
)

let uploads = multer({ storage: storage })
//http://localhost:8000/admin/slider/create
sliderRoute.post("/create",uploads.single('image'),sliderController.create)
//http://localhost:8000/admin/slider/view
sliderRoute.get("/view",sliderController.view)
//http://localhost:8000/admin/slider/delete
sliderRoute.delete("/delete",sliderController.delete)
//http://localhost:8000/admin/slider/update
sliderRoute.put("/update",sliderController.update)

module.exports=sliderRoute