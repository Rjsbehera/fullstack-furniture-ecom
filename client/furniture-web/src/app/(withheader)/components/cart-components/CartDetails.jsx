"use client"
import { RiDeleteBin5Line } from "react-icons/ri";
import { useDispatch, useSelector } from 'react-redux'
import { RemoveCart, UpdateCartQuantity } from '@/redux/cartSlice'
import Link from "next/link";
import { redirect } from "next/dist/server/api-utils";

export default function CartDetails() {
  const dispatch = useDispatch()
  const cart = useSelector((state) => state.cart.cart)
  const subtotal = cart.reduce(
    (total, item) => total + (Number(item.salesprice) || 0) * item.quantity,
    0
  )
  
  let handleCheckOut=()=>{
    redirect('/checkOut')
  }

  return (
    <>
      {/* cart details */}
      <section className='w-full mt-10 mb-15'>
        <div className='max-w-[1140px] mx-auto px-3'>
          <div className='w-full'>
            <div className='w-full'>
              <table className='w-full'>
                <thead>
                  <tr className='bg-[#F2F2F2] flex justify-around items-center py-2 border-b-2 border-b-[#C09578]'>
                    <th>Delete</th>
                    <th>Image</th>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Total</th>
                  </tr>
                </thead>
                <tbody>
                  {cart.length === 0 ? (
                    <tr>
                      <td className='py-8 text-center' colSpan={6}>Your cart is empty.</td>
                    </tr>
                  ) : (
                    cart.map((item) => (
                      <tr className='w-full flex justify-evenly items-center border border-gray-200' key={item._id}>
                        <td className='text-xl text-[#C09578] cursor-pointer'>
                          <button
                            type='button'
                            aria-label={`Remove ${item.name} from cart`}
                            onClick={() => dispatch(RemoveCart(item._id))}
                          >
                            <RiDeleteBin5Line />
                          </button>
                        </td>
                        <td className='max-w-[180px] p-[10px]'>
                          <img src={item.imagePath ? item.imagePath + item.image : item.image} alt={item.name} />
                        </td>
                        <td className='text-[14px]'>{item.name}</td>
                        <td className='text-[15px] font-bold'>Rs. {Number(item.salesprice).toLocaleString('en-IN')}</td>
                        <td className='text-[14px]'>
                          <label htmlFor={`quantity-${item._id}`}>Quantity</label>
                          <input
                            id={`quantity-${item._id}`}
                            className='max-w-[55px] ml-2 pl-2 outline-none border border-gray-200'
                            type='number'
                            min='1'
                            step='1'
                            value={item.quantity}
                            onChange={(event) => dispatch(UpdateCartQuantity({
                              id: item._id,
                              quantity: event.target.value
                            }))}
                          />
                        </td>
                        <td className='text-[15px] font-bold'>
                          Rs. {(Number(item.salesprice) * item.quantity).toLocaleString('en-IN')}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            {/* coupon section */}
            <div className='max-w-[1140px] mx-auto grid grid-cols-2 justify-between gap-5 mt-15'>
              <div className='w-full border border-gray-200'>
                <h3 className='w-full bg-[#212121] text-[15px] text-white px-5 py-2 uppercase'>Coupon</h3>
                <p className='text-[12px] px-5 py-3 mb-2'>Enter your coupon code if you have one.</p>
                <div className='px-5 mb-5'>
                  <input className='px-5 py-2 text-[12px] outline-none border border-gray-200' type="text" placeholder='Coupon Code' />
                  <button className='bg-[#212121] text-[11px] text-white font-bold px-3 py-2 ml-5 rounded-sm hover:bg-[#C09578] uppercase cursor-pointer'>apply coupon</button>
                </div>
              </div>
              <div className='w-full'>
                <h3 className='w-full bg-[#212121] text-[15px] text-white px-5 py-2 uppercase'>Cart Totals</h3>
                <div className='p-5 border border-gray-200'>
                  <div className='flex justify-between'>
                    <p className='text-[13px] font-bold py-2'>Subtotal</p>
                    <p className='font-bold'>Rs. {subtotal.toLocaleString('en-IN')}</p>
                  </div>
                  <div className='flex justify-between'>
                    <p className='text-[13px] font-bold py-2'>Discount (-)</p>
                    <p className='font-bold'>Rs. 0</p>
                  </div>
                  <div className='flex justify-between'>
                    <p className='text-[13px] font-bold py-2'>Total</p>
                    <p className='font-bold'>Rs. {subtotal.toLocaleString('en-IN')}</p>
                  </div>
                  <div className='flex justify-end'>
                    <Link href='/checkOut'>
                    <button className='bg-[#C09578] text-[13px] text-white font-bold px-3 py-2 mt-2.5 rounded-sm hover:bg-[#212121] cursor-pointer' onClick={handleCheckOut} >Proceed To Checkout</button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}