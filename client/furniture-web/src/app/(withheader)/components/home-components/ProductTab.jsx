"use client"
import axios from 'axios';
import Link from 'next/link';
import { useEffect, useState } from 'react'
import { FaRegHeart } from "react-icons/fa";
import { useDispatch, useSelector } from 'react-redux';
import { AddToCart, RemoveCart } from '@/redux/cartSlice';

export default function ProductTab() {

  let adminApiBaseUrl=process.env.NEXT_PUBLIC_DYNAMIC_APIBASEURL

   let [data,setData]=useState([])
    let [path,setPath]=useState("")

    let getProduct=()=>{
        axios.get(`${adminApiBaseUrl}products/view`)
        .then((res)=>res.data)
        .then((finalRes)=>{
        // console.log(finalRes)
        setData(finalRes.data)
        setPath(finalRes.path)
    })
    }

    useEffect(()=>{
     getProduct()
   },[])


  return (
    <>
    <section className='w-full p-[50px] mt-7'>
        <div className='max-w-[1100px] mx-auto'>
            <div className=''>
                <ul className='flex flex-col md:flex-row justify-center items-center gap-2 md:gap-0'>
                    <li className='text-[18px] sm:text-xl leading-12 font-[700px] font-playfair px-[30px] border-2 border-gray-200 hover:text-[#C09578] hover:border-[#C09578]'>Featured</li>
                    <li className='text-[18px] sm:text-xl leading-12 font-[700px] font-playfair px-[20px] sm:px-[30px] border-2 border-gray-200 rounded-[2px] hover:text-[#C09578] hover:border-[#C09578]'>New Arrivals</li>
                    <li className='text-[18px] sm:text-xl leading-12 font-[700px] font-playfair px-[36px] sm:px-[30px] border-2 border-gray-200 rounded-[2px] hover:text-[#C09578] hover:border-[#C09578]'>Onsale</li>
                </ul>
            </div>
            <div className='sm:w-[500px] md:w-[720px] lg:w-[960px] xl:w-[1140px] mx-auto grid sm:grid-cols-1 md:grid-cols-4 gap-5 justify-between items-center px-3 mt-7'>
              {
                  data.map( (obj,index) => <ProductCart key={index} ProductData={obj} imagePath={path}/>)
              }
            </div>
        </div>
    </section>
    </>
  )
}

function ProductCart({ ProductData,imagePath }) {

    let { _id, image, name, description,actualprice, salesprice } = ProductData
    let dispatch=useDispatch()
    let isInCart=useSelector((state)=>state.cart.cart.some((item)=>item._id===_id))

    let handleCart=()=>{
      dispatch(isInCart ? RemoveCart(_id) : AddToCart({...ProductData,imagePath}))
   }


    return (
        <div className='shadow-xl mt-3 bg-white'>
        <Link href={`/product/${_id}`}>
         <figure>
             <img className='w-full max-h-40' src={imagePath+image} alt="image" />
         </figure>
         <p className='text-center text-[13px] font-rubik py-3'>{name}</p>
         <h4 className='text-center text-[15px] font-bold font-playfair py-2 border-b border-b-gray-200'>{description} </h4>
         <p className='text-center text-[#C89878] text-[18px] font-rubik py-3'><span className='text-black line-through'>Rs.{actualprice}</span><span className='ml-2'>Rs.{salesprice}</span></p>
         </Link>
         <div className='flex justify-center items-center gap-2 pb-7'>
             <button className='text-xl bg-gray-100 px-2 sm:px-5 md:px-2 lg:px-5 py-2 hover:bg-[#C09578]'><FaRegHeart /></button>
             <button type='button' className='text-[12px] font-rubik bg-gray-100 px-2 sm:px-5 md:px-2 lg:px-5 py-2 hover:bg-[#C09578]' onClick={handleCart}>{isInCart ? 'Remove Cart' : 'Add To Cart'}</button>
         </div>
       </div>
    )
}