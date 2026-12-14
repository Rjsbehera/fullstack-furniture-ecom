let express = require("express")


let productRoute = express.Router()
let multer = require("multer")
const productController = require("../../controller/adimin/productController")


// halp acces multer
// let uploads=multer({dest:"uploads/product"})

// full access multer
const storage = multer.diskStorage(
    {
        destination: (req, file, cb) => {
            cb(null, "uploads/product")
        },
        filename: (req, file, cb) => {
            cb(null, Date.now() + file.originalname)
        }
    }
)

let uploads = multer({ storage: storage })

//http://localhost:8000/admin/products/create
productRoute.post("/create", uploads.fields(
    [
        {
            name: "image",
            maxCount: 1
        },
        {
            name: "backimage",
            maxCount: 1
        },
        {
            name: "gallery",
            maxCount: 10
        }
    ]
), productController.create)
//http://localhost:8000/admin/products/view
productRoute.get("/view", productController.view)
//http://localhost:8000/admin/products/details
productRoute.get("/details/:id", productController.updateDetails)
//http://localhost:8000/admin/products/delete
productRoute.post("/delete", productController.delete)
//http://localhost:8000/admin/product/update
productRoute.put("/update/:id", uploads.fields(
    [
        {
            name: "image",
            maxCount: 1
        },
        {
            name: "backimage",
            maxCount: 1
        },
        {
            name: "gallery",
            maxCount: 10
        }
    ]
), productController.update)
//http://localhost:8000/admin/products/change-status
productRoute.post("/change-status", productController.changeStatus)
//http://localhost:8000/admin/products/parent
productRoute.get("/parent", productController.parent)
//http://localhost:8000/admin/product/sub-category
productRoute.get("/sub-category/:parentId", productController.subcategory)
//http://localhost:8000/admin/products/sub-category
productRoute.get("/sub-sub-category/:subcatId", productController.subsubcategory)
//http://localhost:8000/admin/products/materials
productRoute.get("/materials", productController.material)
//http://localhost:8000/admin/products/colors
productRoute.get("/colors", productController.color)

module.exports = productRoute