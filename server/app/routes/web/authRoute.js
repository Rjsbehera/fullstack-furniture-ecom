let express = require("express")
const authController = require("../../controller/web/authController")
const multer = require("multer")
let authRoute = express.Router()


const storage = multer.diskStorage(
    {
        destination: (req, file, cb) => {
            cb(null, "uploads/users")
        },
        filename: (req, file, cb) => {
            cb(null, Date.now() + file.originalname)
        }
    }
)

let uploads = multer({ storage: storage })


authRoute.post("/register", authController.register)
authRoute.post("/login", authController.login)
authRoute.get("/view", authController.view)
authRoute.post("/forgot-password", authController.forgotPassword)
authRoute.post("/reset-password/:id", authController.resetPassword)
authRoute.post("/change-password", authController.changePassword)
authRoute.post("/update-profile/:id",uploads.single('image'), authController.updateProfile)

module.exports = authRoute