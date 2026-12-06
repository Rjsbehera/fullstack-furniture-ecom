"use client"
import axios from 'axios'
import iziToast from 'izitoast'
import { useParams } from 'next/navigation'
import React, { useState } from 'react'

export default function ResetPasswordForm() {
    let {id}=useParams()
    let ApiBaseUrl = process.env.NEXT_PUBLIC_APIBASEURL

    let [isSubmiting, setIsSubmiting] = useState(false)

    let handleResetPassword = (e) => {
        setIsSubmiting(true)
        e.preventDefault()
        let obj = {
            newPassword: e.target.newPassword.value,
            confirmPassword: e.target.confirmPassword.value,
        }
        axios.post(`${ApiBaseUrl}auth/reset-password/${id}`, obj)
            .then((res) => res.data)
            .then((finalRes) => {
                if (finalRes.status) {
                    iziToast.show({
                        title: "Success",
                        message: finalRes.msg,
                        position: "topRight"
                    })
                    e.target.reset()
                } else {
                    iziToast.error({
                        title: "Error",
                        message: finalRes.msg,
                        position: "topRight"
                    })
                }
                setIsSubmiting(false)
            })
    }

    return (
        <>
            <section className='w-full mt-5'>
                <div className='max-w-[400px] mx-auto p-10 border border-gray-300 shadow-lg'>
                    <h5 className='text-[16px] font-bold py-5'>Reset password</h5>
                    <form onSubmit={handleResetPassword} >
                        <label className='block py-2'>New password</label>
                        <input className='w-[100%] h-10 pl-3 border border-gray-300 outline-none' type='password' name='newPassword' placeholder='Enter Your New password' required></input>
                        <label className='block py-2'>Confirm password</label>
                        <input className='w-[100%] h-10 pl-3 border border-gray-300 outline-none' type='password' name='confirmPassword' placeholder='Enter Your Confirm password' required></input>
                        <div className='flex gap-2 pt-2'>
                            <input className='' type='checkbox'></input>
                            <p className='text-[14px]'>I accept the Term & Condition</p>
                        </div>
                        <button disabled={isSubmiting} className='bg-blue-500 hover:bg-gray-700 text-white mt-5 w-full py-2 rounded-lg cursor-pointer' type='submit'>{ isSubmiting ? "Saving..." : "Save new password" }</button>
                    </form>
                </div>
            </section>
        </>
    )
}
