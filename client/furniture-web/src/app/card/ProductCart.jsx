"use client"
import Link from "next/link"
import { FaRegHeart } from "react-icons/fa";
import { useDispatch } from 'react-redux';
import { AddToCart } from '@/redux/cartSlice';

export default function ProductCart({ProductData,imagePath}) {

  let Dispatch= useDispatch()


  let {_id,image,description,actualprice,salesprice}=ProductData
  


  return (
    <>
       <div className='shadow-xl mt-3 bg-white'>
        <Link href={`/product/${_id}`}>
         <figure>
             <img className='w-full max-h-40' src={imagePath+image} alt="image" />
         </figure>
         <p className='text-center text-[13px] font-rubik py-3'>{ProductData.name}</p>
         <h4 className='text-center text-[15px] font-bold font-playfair py-2 border-b border-b-gray-200'>{description} </h4>
         <p className='text-center text-[#C89878] text-[18px] font-rubik py-3'><span className='text-black line-through'>Rs.{actualprice}</span><span className='ml-2'>Rs.{salesprice}</span></p>
         </Link>
         <div className='flex justify-center items-center gap-2 pb-7'>
             <button className='text-xl bg-gray-100 px-2 sm:px-5 md:px-2 lg:px-5 py-2 hover:bg-[#C09578]'><FaRegHeart /></button>
             <button className='text-[12px] font-rubik bg-gray-100 px-2 sm:px-5 md:px-2 lg:px-5 py-2 hover:bg-[#C09578]' onClick={() => Dispatch(AddToCart({...ProductData,imagePath}))} >Add To Cart</button>
         </div>
       </div>
    </>
  )
}
