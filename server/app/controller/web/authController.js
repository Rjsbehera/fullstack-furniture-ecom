const bcrypt = require('bcrypt');
const authModel = require('../../model/authModel');
const saltRounds = 10;
const jwt = require('jsonwebtoken');
const nodemailer = require("nodemailer");
const transporter = require('../../config/helper');


const forgotPasswordTemplate = (resetUrl) => {
    const resetAction = resetUrl ? `
            <a href="${resetUrl}" style="display:inline-block;padding:13px 22px;background:#176b5b;color:#ffffff;text-decoration:none;border-radius:4px;font-size:15px;font-weight:600;">Reset password</a>
            <p style="margin:28px 0 0;font-size:12px;line-height:1.6;color:#65717d;">If the button does not work, copy and paste this link into your browser:<br><a href="${resetUrl}" style="color:#176b5b;word-break:break-all;">${resetUrl}</a></p>
    ` : "";

    return `
        <div style="margin:0;padding:32px 16px;background:#f4f6f8;font-family:Arial,sans-serif;color:#202833;">
            <div style="max-width:560px;margin:0 auto;padding:36px;background:#ffffff;border:1px solid #e3e8ed;border-radius:8px;">
                <h1 style="margin:0 0 20px;font-size:24px;color:#202833;">Reset your password</h1>
                <p style="margin:0 0 16px;font-size:15px;line-height:1.6;">We received a request to reset the password for your account.</p>
                <p style="margin:0 0 28px;font-size:15px;line-height:1.6;">Use the button below to continue. If you did not request a password reset, you can ignore this email.</p>
                ${resetAction}
            </div>
        </div>
    `;
};

let authController = {
    register: async (req, res) => {
        let insertObj = req.body;

        let checkEmail = await authModel.findOne({ email: insertObj.email });
        // console.log(checkEmail)
        if (checkEmail) {
            let obj = {
                status: false,
                msg: "This Email Already Exist"
            };
            return res.send(obj);
        }

        let checkMobile = await authModel.findOne({ mobile: insertObj.mobile });
        if (checkMobile) {
            let obj = {
                status: false,
                msg: "This Mobile Already Exist"
            };
            return res.send(obj);
        }

        const hash = bcrypt.hashSync(insertObj.password, saltRounds);
        insertObj.password = hash;

        let userRes = await authModel(insertObj);
        let insertData = await userRes.save();
        let responseData = insertData.toObject();
        delete responseData.password;
        let token = jwt.sign({ id: insertData._id }, process.env.TOKENKEY);

        let obj = {
            status: true,
            msg: "Registration Done",
            data: responseData,
            token
        };
        return res.send(obj);
    },

    login: async (req, res) => {
        let { email, password } = req.body;

        let checkEmail = await authModel.findOne({ email: email });
        // console.log(checkEmail)
        if (checkEmail) {
            let dbPassword = checkEmail.password;
            
            if (bcrypt.compareSync(password, dbPassword)) {
                let token = jwt.sign({ id: checkEmail._id }, process.env.TOKENKEY);

                let responseData = checkEmail.toObject();
                // console.log(responseData)
                delete responseData.password;
                let obj = {
                    status: true,
                    msg: "Login Successfully",
                    token,
                    data: responseData
                };
                return res.send(obj);
            } else {
                let obj = {
                    status: false,
                    msg: "Invalid Password"
                };
                return res.send(obj);
            }
        } else {
            let obj = {
                status: false,
                msg: "Invalid Email Id"
            };
            return res.send(obj);
        }
    },
    view: async (req, res) => {

        const viewRes = await authModel.find()
        res.send(
            {
                status: true,
                msg: "color view",
                viewRes
            }
        )
    },
    forgotPassword: async (req, res) => {
        try {
            let { email } = req.body
            let checkEmail = await authModel.findOne({ email: email });
            if (checkEmail) {

                const resetUrl = `${process.env.RESET_PASSWORD_URL}${checkEmail._id}`

                const info = await transporter.sendMail({
                    from: '"Example Mail" <rajeshbehera0120123@gmail.com>', // sender address
                    to: email, // list of recipients
                    subject: "Hello", // subject line
                    text: "Hello world?", // plain text body
                    html: forgotPasswordTemplate(resetUrl), // HTML body
                });
                let obj = {
                    status: true,
                    msg: "Reset Link Sent Your Email"
                }
                res.send(obj)

                console.log("Message sent: %s", info.messageId);
                // Preview URL is only available when using an Ethereal test account
                console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
            } else {
                let obj = {
                    status: false,
                    msg: "Email-Id Not exist"
                }
                res.send(obj)
            }
        } catch (err) {
            console.error("Error while sending mail:", err);
        }
    },
    resetPassword: async (req, res) => {
        let { id } = req.params
        let { newPassword, confirmPassword } = req.body
        if (newPassword == confirmPassword) {
            const hash = bcrypt.hashSync(newPassword, saltRounds);
                await authModel.updateOne(
                    {
                        _id: id
                    },
                    {
                        $set: {
                            password: hash
                        }
                    }
                )
            let obj = {
                status: true,
                msg: "Password Reset Successfully"
            }
            return res.send(obj)
        } else {
            let obj={
                status:false,
                msg:"New Password and Confirm Password Not Matched"
            }
            return res.send(obj)
        }
    },
    changePassword: async (req, res) => {
        let { oldPassword, newPassword, confirmPassword } = req.body

        let token = req.headers.authorization.split(" ")[1]
        // console.log(token)
        let decoded = jwt.verify(token, process.env.TOKENKEY)
        // console.log(decoded)
        let { id } = decoded
        let data = await authModel.findOne({ _id: id })
        // console.log(data)
        let dbPassword = data.password
        if (bcrypt.compareSync(oldPassword, dbPassword)) {
            if (newPassword !== confirmPassword) {
                let obj = {
                    status: false,
                    msg: "Your newPassword and confirmPassword do not matchd"
                }
                return res.send(obj)
            } else {
                const hash = bcrypt.hashSync(newPassword, saltRounds);
                await authModel.updateOne(
                    {
                        _id: id
                    },
                    {
                        $set: {
                            password: hash
                        }
                    }
                )
                let obj = {
                    status: true,
                    msg: "Password Changed Successfully",
                    data: req.body
                }
                res.send(obj)
            }
        }
        else {
            let obj = {
                status: false,
                msg: "Invalid Old Password"
            }
            res.send(obj)
        }
    },
    updateProfile: async (req, res) => {
        
        let token = req.headers.authorization.split(" ")[1]
        // console.log(token)
        let decoded = jwt.verify(token, process.env.TOKENKEY)
        // console.log(decoded)
        let { id } = decoded
        let updateData = req.body
        if (req.file) {
            updateData['image'] = req.file.filename
        }
        let updateRes = await authModel.updateOne(
            {
                _id: id
            },
            {
                $set: updateData
            }
        )
        let obj = {
            status: true,
            msg: "Profile Updated Sucessfully",
            updateRes
        }
        res.send(obj)
    }
};

module.exports = authController;