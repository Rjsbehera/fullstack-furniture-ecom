/* global process */
"use client"

import Link from 'next/link'
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useRouter } from 'next/navigation'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useRazorpay } from "react-razorpay";
import { ClearCart } from '@/redux/cartSlice'


const initialAddress = {
    name: "",
    mobile: "",
    email: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    country: "India",
}
const inputClass = 'w-full rounded-sm border border-gray-200 px-3 py-1 outline-none'

export default function Checkout() {

  const { error, isLoading, Razorpay } = useRazorpay();
  const dispatch = useDispatch()
  const router = useRouter()

  const [shippingAddress, setShippingAddress] = useState(initialAddress)
  const [paymentMethod, setPaymentMethod] = useState('cod')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const cart = useSelector((state) => state.cart.cart)
  const subtotal = cart.reduce(
    (total, item) => total + (Number(item.salesprice) || 0) * item.quantity,
    0
  )
  const orderItems = cart.map((item) => ({
    id: item._id,
    name: item.name,
    image: item.imagePath ? `${item.imagePath}${item.image}` : item.image,
    sale_price: Number(item.salesprice) || 0,
    quantity: item.quantity,
  }))

  let GST=100
  let ShippingCharge=30
  let Discount=50
  let grandTotal=subtotal+GST+ShippingCharge-Discount

   let apiBaseUrl = process.env.NEXT_PUBLIC_APIBASEURL
    const handleAddressChange = (e) => {
        setShippingAddress({ ...shippingAddress, [e.target.name]: e.target.value })
    }

    let token = useSelector((allStore) => allStore.auth.token)
    // console.log(token)

    const placeOrder = async (e) => {
        e.preventDefault()
        if (isSubmitting) return
        if (!apiBaseUrl || !token) {
            toast.error("Please sign in again before placing your order.")
            return
        }
        if (paymentMethod === "online" && (error || isLoading)) {
            toast.error(error || "Online payment is not available right now.")
            return
        }

        setIsSubmitting(true)
        try {
            const { data: finalRes } = await axios.post(
                `${apiBaseUrl}order/place-order`,
                {
                    orderItems,
                    shippingAddress,
                    paymentMethod,
                    totalAmount: grandTotal,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            )

            if (!finalRes?.status) {
                throw new Error(finalRes?.message || "Unable to place your order.")
            }

            if (paymentMethod === "cod") {
                dispatch(ClearCart())
                toast.success("Order placed successfully!")
                router.push("/thankyou")
                return
            }

            const { amount_due, currency, id } = finalRes.data
            
            const { keyId } = finalRes
            console.log(keyId)
            if (!keyId) {
                throw new Error("Online payment could not be initialized. Please try again.")
            }

            let hasPaymentResponse = false
            const razorpayInstance = new Razorpay({
                key: keyId,
                amount: amount_due,
                currency,
                name: "Furniture Website",
                description: "Furniture Website",
                order_id: id,
                handler: async (response) => {
                    hasPaymentResponse = true
                    console.log("payment successful metadata", {
                        razorpay_payment_id: response.razorpay_payment_id,
                        razorpay_order_id: response.razorpay_order_id,
                    })

                    try {
                        const { data: verifyRes } = await axios.post(
                            `${apiBaseUrl}order/verify-payment`,
                            response,
                            {
                                headers: {
                                    Authorization: `Bearer ${token}`
                                }
                            }
                        )

                        if (!verifyRes?.status) {
                            throw new Error(verifyRes?.message || "Payment verification failed.")
                        }

                        dispatch(ClearCart())
                        toast.success("Payment successful and verified!")
                        router.push("/thankyou")
                    } catch (verificationError) {
                        toast.error(
                            verificationError.response?.data?.message ||
                            verificationError.message ||
                            "Payment verification failed. Please contact support."
                        )
                        setIsSubmitting(false)
                    }
                },
                modal: {
                    ondismiss: () => {
                        if (!hasPaymentResponse) {
                            setIsSubmitting(false)
                        }
                    }
                },
                prefill: {
                    name: shippingAddress.name,
                    email: shippingAddress.email,
                    contact: shippingAddress.mobile,
                },
                theme: {
                    color: "#F37254",
                },
            })

            razorpayInstance.on("payment.failed", (failure) => {
                toast.error(failure.error?.description || "Payment failed. Please try again.")
                setIsSubmitting(false)
            })
            razorpayInstance.open()
        } catch (orderError) {
            toast.error(
                orderError.response?.data?.message ||
                orderError.message ||
                "Unable to place your order. Please try again."
            )
            setIsSubmitting(false)
        }
    }

//      const placeOrder = (e) => {
//         e.preventDefault()
//         let orderData = {
//             orderItems,
//             shippingAddress,
//             paymentMethod,
//             totalAmount: grandTotal,
//         }
//         axios.post(
//             `${apiBaseUrl}order/place-order`,
//             orderData,
//             {
//                 headers: {
//                     Authorization: `Bearer ${token}`
//                 }
//             }
//         )
//             .then((res) => res.data)
//             .then((finalRes) => {

//                 if (paymentMethod == "cod") {
//                     if (finalRes.status) {

//                     }
//                 }
//                 else {


//                     let { amount_due, currency, id } = finalRes.data


//                     const options = {
//                         key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
//                         amount: amount_due,          // Amount in paise (e.g., 50000 paise = ₹500)
//                         currency: currency,
//                         name: "Furniture Website",
//                         description: "Furniture Website",
//                         order_id: id,            // Generated Order ID from backend
//                         handler: function (response) {
//                             // Verify payment API.
//                             axios.post(
//                                 `${apiBaseUrl}order/verify-payment`,
//                                 response)
//                                 .then((res) => res.data)
//                                 .then((verifyRes) => {
//                                     if (verifyRes.status) {
//                                         toast.success("Payment successful and verified!");
//                                     } else {
//                                         toast.error("Payment verification failed. Please contact support.");
//                                     }
//                                 })
//                                 .catch((error) => {
//                                     console.error("Error verifying payment:", error);
//                                     toast.error("An error occurred while verifying payment. Please try again.");
//                                 });

//                             // Always send response.razorpay_payment_id, order_id, and signature
//                             // to your backend to verify the integrity of the payment.
//                         },
//                         prefill: {
//                             name: "Rajesh",
//                             email: "rajeshgamil.com",
//                             contact: "4578964521",
//                         },
//                         theme: {
//                             color: "#F37254",
//                         },
//                     };

//                     const razorpayInstance = new Razorpay(options);
//                     razorpayInstance.open();

//             }
//         })
// }

  return (
    <section className='w-full bg-[#fafafa] py-8 md:py-10'>
      <form onSubmit={placeOrder} className='mx-auto max-w-[1140px] px-3'>
        <div className='grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,.95fr)_minmax(360px,1.05fr)]'>
          <aside className='order-1 h-fit border border-gray-200 bg-white lg:sticky lg:top-6'>
            <h3 className='bg-[#212121] px-3 py-2 text-[15px] font-bold uppercase text-white'>
              Your order
            </h3>
            <div className='p-5'>
              <table className='w-full'>
                <thead>
                  <tr className='grid grid-cols-2 items-center justify-around bg-[#F2F2F2]'>
                    <th className='py-2.5 text-[13px]'>Product</th>
                    <th className='py-2.5 text-[13px]'>Total</th>
                  </tr>
                </thead>
                <tbody>
                  {cart.length === 0 ? (
                    <tr className='grid grid-cols-1 items-center justify-around'>
                      <td className='border border-gray-200 py-2 text-center'>Your Cart is Empty</td>
                    </tr>
                  ) : (
                    cart.map((item) => (
                      <tr className='grid grid-cols-2 items-center justify-around' key={item._id}>
                        <td className='border border-gray-200 py-3 text-center text-[13px]'>
                          {item.name} x({item.quantity})
                        </td>
                        <td className='border border-gray-200 py-3 text-center text-[13px]'>
                          Rs. {Number(item.salesprice * item.quantity).toLocaleString('en-IN')}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
                <tfoot className='border-black mt-5'>
                  <tr className='grid grid-cols-2 items-center justify-around border-b border-b-gray-200'>
                    <th className='text-[14px]'>Cart Subtotal</th>
                    <td className='py-3 text-center text-[14px]'>Rs. {Number(subtotal).toLocaleString('en-IN')}</td>
                  </tr>
                  <tr className='grid grid-cols-2 items-center justify-around border-b border-b-gray-200'>
                    <th className='text-[14px]'>Shippping Charge (-)</th>
                    <td className='py-3 text-center text-[14px]'>Rs. {Number(ShippingCharge).toLocaleString('en-IN')}</td>
                  </tr>
                  <tr className='grid grid-cols-2 items-center justify-around border-b border-b-gray-200'>
                    <th className='text-[14px]'>GST (-)</th>
                    <td className='py-3 text-center text-[14px]'>Rs. {Number(GST).toLocaleString('en-IN')}</td>
                  </tr>
                  <tr className='grid grid-cols-2 items-center justify-around border-b border-b-gray-200'>
                    <th className='text-[14px]'>Discount (-)</th>
                    <td className='py-3 text-center text-[14px]'>Rs. {Number(Discount).toLocaleString('en-IN')}</td>
                  </tr>
                  <tr className='grid grid-cols-2 items-center justify-around border-b border-b-gray-200'>
                    <th className='text-[14px]'>Order Total</th>
                    <td className='py-3 text-center text-[14px] font-bold'>Rs. {Number(grandTotal).toLocaleString('en-IN')}</td>
                  </tr>
                </tfoot>
              </table>

              <div className='mt-6 border-t border-gray-200 pt-5'>
                <h4 className='mb-3 text-[14px] font-bold text-[#212121]'>Payment Method</h4>
                <label className='flex cursor-pointer items-center gap-3 border border-gray-200 px-3 py-3 text-[13px]'>
                  <input
                    type='radio'
                    name='paymentMethod'
                    value='cod'
                    checked={paymentMethod === 'cod'}
                    onChange={(event) => setPaymentMethod(event.target.value)}
                    className='accent-[#C09578]'
                  />
                  Cash on Delivery (COD)
                </label>
                <label className='mt-2 flex cursor-pointer items-center gap-3 border border-gray-200 px-3 py-3 text-[13px]'>
                  <input
                    type='radio'
                    name='paymentMethod'
                    value='online'
                    checked={paymentMethod === 'online'}
                    onChange={(event) => setPaymentMethod(event.target.value)}
                    className='accent-[#C09578]'
                  />
                  Online Payment
                </label>
              </div>

              <button
                className='mt-6 w-full cursor-pointer rounded-sm bg-[#C09578] px-3 py-2.5 text-[15px] font-bold text-white hover:bg-[#212121] disabled:cursor-not-allowed disabled:opacity-50'
                type='submit'
                disabled={cart.length === 0 || isSubmitting || (paymentMethod === "online" && isLoading)}
              >
                {isSubmitting ? "Processing..." : paymentMethod === "cod" ? "Place Order" : `Pay Rs. ${grandTotal}`}
              </button>
              <Link
                href='/cart'
                className='mt-3 block w-full rounded-sm border border-[#212121] px-3 py-2.5 text-center text-[15px] font-bold text-[#212121] transition hover:bg-[#212121] hover:text-white'
              >
                Back to Cart
              </Link>
            </div>
          </aside>

          <div className='order-2 border border-gray-200 bg-white p-5 md:p-7'>
            <h3 className='mb-4 border-b border-gray-200 pb-3 text-[15px] font-bold uppercase text-[#212121]'>
              Billing address
            </h3>

            <div className='w-full'>
              <div className='grid w-full grid-cols-1 justify-between gap-5 sm:grid-cols-2'>
                <div>
                  <label className='block py-2 text-[13px]'>Name*</label>
                  <input className={`${inputClass} mb-2 required`} type='text' name='name' value={shippingAddress.name ?? ""} required onChange={handleAddressChange} />
                </div>
                <div>
                  <label className='block py-2 text-[13px]'>Mobile number*</label>
                  <input className={`${inputClass} mb-2 required`} type='tel' name='mobile' value={shippingAddress.mobile} required onChange={handleAddressChange} />
                </div>
              </div>
            </div>
            <div className='w-full'>
              <div className='grid w-full grid-cols-1 justify-between gap-5 sm:grid-cols-2'>
                <div>
                  <label className='block py-2 text-[13px]'>Billing email*</label>
                  <input className={`${inputClass} mb-2 required`} type='email' name='email' value={shippingAddress.email} required onChange={handleAddressChange} />
                </div>
              </div>
            </div>
            <div className='mb-3 w-full'>
              <label className='block py-2 text-[13px]' htmlFor=''>Address</label>
              <textarea cols={2} rows={2} className={`${inputClass} mb-2 required`} type='text' name='address' value={shippingAddress.address} required onChange={handleAddressChange} />
            </div>
            <div className='mb-3 w-full'>
              <div className='grid w-full grid-cols-1 justify-between gap-5 sm:grid-cols-2'>
                <div>
                  <label className='block py-2 text-[13px]'>Country*</label>
                  <input className={`${inputClass} mb-2 required`} type='text' name='country' value={shippingAddress.country} required onChange={handleAddressChange} />
                </div>
                <div>
                  <label className='block py-2 text-[13px]'>State*</label>
                  <input className={`${inputClass} mb-2 required`} type='text' name='state' value={shippingAddress.state} required onChange={handleAddressChange} />
                </div>
                <div>
                  <label className='block py-2 text-[13px]'>City*</label>
                  <input className={`${inputClass} mb-2 required`} type='text' name='city' value={shippingAddress.city} required onChange={handleAddressChange} />
                </div>
                <div>
                  <label className='block py-2 text-[13px]'>Pin-Code*</label>
                  <input className={`${inputClass} mb-2 required`} type='tel' name='pincode' value={shippingAddress.pincode} required onChange={handleAddressChange} />
                </div>
              </div>
            </div>

            {/* <div className='mt-5 w-full'>
              <input
                type='checkbox'
                id='mycheckBox'
                checked={shippingAddress}
                onChange={(event) => setShippingAddress(event.target.checked)}
              />
              <label htmlFor='mycheckBox' className='mb-5 ml-3 bg-[#212121] p-2 text-[15px] capitalize text-white cursor-pointer'>
                ship to a different address
              </label>
              {shippingAddress && (
                <div className='mt-5 w-full'>
                  <div className='grid w-full grid-cols-1 justify-between gap-5 sm:grid-cols-2'>
                    <div className='w-full'>
                      <label className='block py-2 text-[13px]'>Billing Name*</label>
                      <input className={`${inputClass} mb-2 required`} type='text' name='name' value={shippingAddress.name ?? ""} required onChange={handleAddressChange} />
                    </div>
                    <div className='w-full'>
                      <label className='block py-2 text-[13px]'>Billing email*</label>
                      <input className={`${inputClass} mb-2 required`} type='email' name='email' value={shippingAddress.email} required onChange={handleAddressChange} />
                    </div>
                  </div>
                  <div className='w-full'>
                    <label className='block py-2 text-[13px]' htmlFor=''>Billing Mobile Number*</label>
                    <input className='mb-2 w-full rounded-sm border border-gray-200 px-3 py-1 outline-none required' type='tel' name='mobile' value={shippingAddress.mobile} required onChange={handleAddressChange} />
                  </div>
                   <div className='mb-3 w-full'>
                    <label className='block py-2 text-[13px]' htmlFor=''>Address</label>
                    <textarea cols={2} rows={2} className={`${inputClass} mb-2 required`} type='text' name='address' value={shippingAddress.address} required onChange={handleAddressChange} />
                  </div>
                  <div className='mb-3 w-full'>
                    <div className='grid w-full grid-cols-1 justify-between gap-5 sm:grid-cols-2'>
                      <div>
                        <label className='block py-2 text-[13px]'>Country*</label>
                        <input className={`${inputClass} mb-2 required`} type='text' name='country' value={shippingAddress.country} required onChange={handleAddressChange} />
                      </div>
                      <div>
                        <label className='block py-2 text-[13px]'>State*</label>
                        <input className={`${inputClass} mb-2 required`} type='text' name='state' value={shippingAddress.state} required onChange={handleAddressChange} />
                      </div>
                      <div>
                        <label className='block py-2 text-[13px]'>City*</label>
                        <input className={`${inputClass} mb-2 required`} type='text' name='city' value={shippingAddress.city} required onChange={handleAddressChange} />
                      </div>
                      <div>
                        <label className='block py-2 text-[13px]'>Pin-Code*</label>
                        <input className={`${inputClass} mb-2 required`} type='tel' name='pincode' value={shippingAddress.pincode} required onChange={handleAddressChange} />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div> */}

            <div className='mt-5 w-full'>
              <h3 className='pb-1 text-[12px] font-bold'>Order Notes</h3>
              <textarea className='w-full resize-none border border-gray-200 pl-5 text-[12px] outline-none' rows='7' name='' id='' placeholder='Notes about your order e.g. Special notes for delivery'></textarea>
            </div>
          </div>
        </div>
      </form >
    </section>
  )
}
