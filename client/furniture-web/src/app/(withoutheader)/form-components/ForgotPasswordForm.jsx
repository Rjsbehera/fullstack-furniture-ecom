"use client"
import axios from 'axios'
import iziToast from 'izitoast'
import React, { useState } from 'react'
import Link from 'next/link'

export default function ForgotPasswordForm() {
  let ApiBaseUrl = process.env.NEXT_PUBLIC_APIBASEURL
  
    let [isSubmiting, setIsSubmiting] = useState(false)
    
    let handleForgotPassword=(e)=>{
      setIsSubmiting(true)
      e.preventDefault()
      let obj={
        email:e.target.email.value
      }
      axios.post(`${ApiBaseUrl}auth/forgot-password`,obj)
      .then((res)=>res.data)
      .then((finalRes)=>{
        if(finalRes.status){
          iziToast.show({
            title:"Success",
            message:finalRes.msg,
            position:"topRight"
          })
          e.target.reset()
        }else{
          iziToast.error({
            title:"Error",
            message:finalRes.msg,
            position:"topRight"
          })
        }
        setIsSubmiting(false)
      })
    }

  return (
    <>
    <section className='w-full mt-5'>
        <div className='max-w-[400px] mx-auto p-10 border border-gray-300 shadow-lg'>
            <h5 className='text-[16px] font-bold py-5'>Forgot your password</h5>
            <p className='text-[16px] mb-5'>Enter your email and we'll send you a link to forgot your password.</p>
            <form onSubmit={handleForgotPassword} >
                <label className='block py-2'>Email</label>
                <input className='w-[100%] h-10 pl-3 border border-gray-300 outline-none' type='email' name='email' placeholder='Enter Your Email' required></input>
                <button disabled={isSubmiting}  className='bg-black hover:bg-gray-700 text-white mt-10 w-full py-2 rounded-lg cursor-pointer' type='submit'>{ isSubmiting ? "Sending..." : "Sent Reset Link" }</button>
            </form>
            <p className='mt-5 cursor-pointer'>Don't have an account?<Link href='/register' className="font-medium text-indigo-600 hover:text-indigo-500" >Sign in</Link></p>
        </div>
    </section>
    </>
  )
}
