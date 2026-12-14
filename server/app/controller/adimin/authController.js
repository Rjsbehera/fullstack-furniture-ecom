const bcrypt = require('bcrypt')
const saltRounds = 10;
const adminAuthModel = require("../../model/adminAuthModel")


let authController = {
    login: async (req, res) => {
        let { email, password } = req.body
        
        if (!email || !password) {
            let obj = {
                status: false,
                msg: "Email and Password Are Required"
            }
            return res.send(obj)
        }
<<<<<<< HEAD

        try {
            const envLogin =
                process.env.ADMIN_EMAIL &&
                process.env.ADMIN_PASSWORD &&
                email === process.env.ADMIN_EMAIL &&
                password === process.env.ADMIN_PASSWORD

            let userData = await adminAuthModel.findOne({ email })

            if (envLogin && !userData) {
                userData = await adminAuthModel.create({ email, password })
            }

            const dbLogin = userData && userData.password === password

            if (envLogin || dbLogin) {
                let obj = {
                    status: true,
                    msg: "Login Done",
                    data: userData
                }
                return res.send(obj)
            }

            return res.send({
                status: false,
                msg: 'Wrong Credential'
            })
        } catch (error) {
            return res.status(500).send({
                status: false,
                msg: 'Unable to login. Please try again.'
            })
=======
        if (email == process.env.ADMIN_EMAIL && password == process.env.ADMIN_PASSWORD) {
            // let insertData={email,password}
            let userData = await adminAuthModel({ email, password }).save()

            let obj = {
                status: true,
                msg: "Login Done",
                data: userData
            }
            return res.send(obj)
        } else {
            let obj = {
                status: false,
                msg: 'Wrong Creadential'
            }
            return res.send(obj)
>>>>>>> d424ac2d06387de96ec7dec6c24409d2e5eab7a4
        }
    },
    changePassword: async (req, res) => {
        let { oldPassword, newPassword, confirmPassword } = req.body
        let { id } = req.params

        let checkOldPassword = await adminAuthModel.findOne({ password: oldPassword })
        if (checkOldPassword) {
            if (newPassword != confirmPassword) {
                let obj = {
                    status: false,
                    msg: 'New Password and Confirm Password Do Not Matched'
                }
                return res.send(obj)
            } else {
                await adminAuthModel.updateOne(
                    {
                        _id:id
                    },
                    {
                        $set:{
                            password:newPassword
                        }
                    }
                )

                let obj = {
                    status: true,
                    msg: "Password Changed Succssfully",
                    data: req.body
                }
                return res.send(obj)
            }
        } else {
            let obj = {
                status: false,
                msg: 'Incorrect Old Password'
            }
            return res.send(obj)
        }
    },
    updateProfile: async (req, res) => {
        let { id } = req.params
        let updateData = req.body
        if (req.file) {
            updateData['image'] = req.file.filename
        }
        let updateRes = await adminAuthModel.updateOne(
            {
                _id: id
            },
            {
                $set: updateData
            }
        )

        let obj = {
            status: true,
            msg: "Profile Updated Successfully",
            updateRes
        }
        res.send(obj)
    }

}

module.exports = authController