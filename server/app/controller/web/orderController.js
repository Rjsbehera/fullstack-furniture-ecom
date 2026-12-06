
let jwt = require("jsonwebtoken")
const crypto = require("crypto");
const Razorpay = require('razorpay');
const nodemailer = require("nodemailer");
const transporter = require('../../config/helper');
const orderModel = require("../../model/orderModel");

const razorpayKeyId = process.env.RAZORPAY_KEY_ID?.trim();
const razorpayKeySecret = process.env.RAZORPAY_KEY_SECRET?.trim();


let orderController = {
    saveOrder: async (req, res) => {
        const authorization = req.headers.authorization;
        const token = authorization?.startsWith("Bearer ") ? authorization.slice(7) : null;
        if (!token) {
            return res.status(401).json({ status: false, message: "Authorization is required. Please sign in again." });
        }

        let decoded;
        try {
            decoded = jwt.verify(token, process.env.TOKENKEY);
        } catch {
            return res.status(401).json({ status: false, message: "Your session is invalid. Please sign in again." });
        }
        let { id } = decoded
        let orderData = req.body
        if (orderData.paymentMethod == "cod") {
            orderData['orderStatus'] = "processing"
            orderData['userId'] = id
            let savedOrder = await orderModel.create(orderData)
            let obj = {
                status: true,
                message: "Order Save Successfully",
                data: savedOrder
            }

            res.status(200).json(obj)

        }
        else {
            if (!razorpayKeyId || !razorpayKeySecret) {
                return res.status(503).json({
                    status: false,
                    message: "Online payment is not configured on the server."
                });
            }

            const razorpayInstance = new Razorpay({
                key_id: razorpayKeyId,
                key_secret: razorpayKeySecret,
            });

            const totalAmount = Number(orderData.totalAmount);
            const amountInPaise = Math.round(totalAmount * 100);
            if (!Number.isFinite(totalAmount) || !Number.isSafeInteger(amountInPaise) || amountInPaise <= 0) {
                return res.status(400).json({
                    status: false,
                    message: "The order amount is invalid."
                });
            }

            orderData['userId'] = id
            orderData.totalAmount = totalAmount
            let savedOrder = await orderModel.create(orderData)



            // Create a Razorpay order
            const options = {
                amount: amountInPaise,
                currency: "INR",
                receipt: savedOrder._id,
            };

            let order;
            try {
                order = await razorpayInstance.orders.create(options);
            } catch (error) {
                await orderModel.deleteOne({ _id: savedOrder._id });
                const statusCode = Number(error?.statusCode);
                const providerDescription = error?.error?.description;
                console.error("Razorpay order creation failed.", {
                    statusCode: Number.isFinite(statusCode) ? statusCode : null,
                    code: error?.error?.code,
                    description: providerDescription,
                    field: error?.error?.field,
                    source: error?.error?.source,
                    step: error?.error?.step,
                    reason: error?.error?.reason
                });

                if (statusCode === 401) {
                    return res.status(502).json({
                        status: false,
                        message: "Razorpay rejected the server credentials. Check that the key ID and secret are a matching test or live pair."
                    });
                }

                if (statusCode === 400) {
                    return res.status(502).json({
                        status: false,
                        message: providerDescription === "Access Denied"
                            ? "Razorpay denied order creation. Check that these API keys belong to the correct active account and mode, and that online payments are enabled for the account."
                            : providerDescription || "Razorpay rejected the order details. Check the amount and payment account settings."
                    });
                }

                return res.status(502).json({
                    status: false,
                    message: statusCode >= 500
                        ? "Razorpay is temporarily unavailable. Please try again shortly."
                        : "Could not connect to Razorpay. Check the server's outbound network connection and try again."
                });
            }


            let orderID = order.id;
            await orderModel.updateOne(
                {
                    _id: savedOrder._id
                },
                {
                    $set: {
                        razorpayOrderId: orderID
                    }
                }
            )

            res.status(200).json({
                status: true,
                message: "Online Payment Order Save Successfully",
                data: order,
                keyId: razorpayKeyId
            })

            // res.saveOrder.status(200).json({
            //     status: true,
            //     message: "Online Payment Order Save Successfully",
            //     data: options
            // })



            // res.status(200).json({
            //     status: true,
            //     order,
            //     message: "Online Payment Order Save Successfully",
            //     data: orderData
            // })
        }


    },
    getOrders: async (req,res) => {
        let getOrders=await orderModel.find()
        let obj={
            status:true,
            message:"Order View Successfull",
            orders:getOrders
        }
        res.send(obj)

    },
    getOrderById: async () => {

    },
    updateOrderStatus: async () => {

    },
    verifyPayment: async (req, res) => {
        const authorization = req.headers.authorization;
        const token = authorization?.startsWith("Bearer ") ? authorization.slice(7) : null;
        if (!token) {
            return res.status(401).json({ status: false, message: "Authorization is required. Please sign in again." });
        }

        let decoded;
        try {
            decoded = jwt.verify(token, process.env.TOKENKEY);
        } catch {
            return res.status(401).json({ status: false, message: "Your session is invalid. Please sign in again." });
        }
        if (!decoded?.id) {
            return res.status(401).json({ status: false, message: "Your session is invalid. Please sign in again." });
        }

        if (!razorpayKeySecret) {
            return res.status(503).json({ status: false, message: "Payment verification is not configured on the server." });
        }

        const { razorpay_payment_id, razorpay_order_id, razorpay_signature } = req.body || {};
        if (
            typeof razorpay_payment_id !== "string" ||
            typeof razorpay_order_id !== "string" ||
            typeof razorpay_signature !== "string" ||
            !/^[a-f0-9]{64}$/i.test(razorpay_signature)
        ) {
            return res.status(400).json({ status: false, message: "Invalid payment verification details." });
        }

        const expectedSignature = crypto
            .createHmac("sha256", razorpayKeySecret)
            .update(`${razorpay_order_id}|${razorpay_payment_id}`)
            .digest("hex");
        const receivedSignature = Buffer.from(razorpay_signature, "hex");
        const expectedSignatureBuffer = Buffer.from(expectedSignature, "hex");

        if (!crypto.timingSafeEqual(receivedSignature, expectedSignatureBuffer)) {
            return res.status(400).json({ status: false, message: "Payment signature is invalid." });
        }

        const updateResult = await orderModel.updateOne(
            {
                razorpayOrderId: razorpay_order_id,
                paymentMethod: "online",
                userId: decoded.id
            },
            {
                $set: {
                    orderStatus: "processing",
                    paymentStatus: "success",
                    razorpayPaymentId: razorpay_payment_id
                }
            }
        );

        if (!updateResult.matchedCount) {
            return res.status(404).json({ status: false, message: "Order not found." });
        }

        return res.status(200).json({
            status: true,
            message: "Payment Status Updated Successfully"
        })

    },
    updatePaymentStatus: async (req, res) => {
        let {razorpay_payment_id,razorpay_order_id,razorpay_signature}=req.body
        const updateResult = await orderModel.updateOne(
            {
                razorpayOrderId: razorpay_order_id,
                userId: decoded.id
            },
            {
                $set: {
                    orderStatus: "processing",
                    paymentStatus: "success",
                    razorpayPaymentId: razorpay_payment_id
                }
            }
        );

        return res.status(200).json({
            status: true,
            message: "Payment Status Updated Successfully"
        })

     },
     orderPlaced:async(req,res)=>{
        let {shippingAddress}=req.body
        let email=shippingAddress.email
        let checkEmail=await orderModel.findOne()
        if(checkEmail){}
     }
}

module.exports = orderController