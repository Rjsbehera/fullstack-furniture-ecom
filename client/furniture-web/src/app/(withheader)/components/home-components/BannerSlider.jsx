"use client";
import React, { useEffect, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';
import axios from 'axios';

export default function BannerSlider() {

  let dynamicApiBaseUrl = process.env.NEXT_PUBLIC_DYNAMIC_APIBASEURL
  let [data,setData]=useState([])
  let [path,setPath]=useState("")

  useEffect(()=>{
     axios.get(`${dynamicApiBaseUrl}slider/view`)
  .then((res)=>res.data)
  .then((finalRes)=>{
    setData(finalRes.data)
    setPath(finalRes.path)
  })
  },[])

  return (
    <>
       <section className='w-full mx-auto'>
        <Swiper
          modules={[Pagination, Autoplay, EffectFade]}
          pagination={{ clickable: true, }}
          slidesPerView={1}
          loop
          effect={'fade'}
        autoplay={{delay:1000,
          disableOnInteraction:true,
        }} 
        >
            {
              data.map((obj,index)=>(
                <SwiperSlide>
            <div key={index}>
                <img className='w-full' src={path+obj.image} alt="image" />
            </div>
          </SwiperSlide>
              ))
            }
            {/* <SwiperSlide>
            <div>
                <img className='w-full' src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/slider/648e23d4-5e5d-4fd0-b0f7-856ee45c6629-1671388137.jpg" alt="" />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div>
                <img className='w-full' src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/slider/541928cd-e696-4c09-9f1c-bc9d7127c451-1671388153.jpg" alt="" />
            </div>
          </SwiperSlide> */}
        </Swiper>
      </section>
    </>
  )
}
