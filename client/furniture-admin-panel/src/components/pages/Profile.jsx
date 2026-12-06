import { useState,useRef } from 'react'
import BreadCrumbs from '../common/BreadCrumbs'
import { FaMobile } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";
import axios from 'axios';
import iziToast from 'izitoast';

export default function Profile() {
const [activeTab,setactiveTab]=useState("profile")
 const formRef=useRef()
    const handleClick=()=>{
        formRef.current.reportValidity()
    }

    let apiBaseUrl = import.meta.env.VITE_APIBASEPATH
    
    let handleProfile=(e)=>{
        e.preventDefault()
        let id=localStorage.getItem('adminId')
        if(!id){
            iziToast.error({
                title:"Error",
                message:"Admin ID is missing. Please log in again.",
                position:'topRight'
            })
            return 
        }
        let formData=new FormData(e.target)
        axios.put(`${apiBaseUrl}auth/update-profile/${id}`,formData)
        .then((res)=>res.data)
        .then((finalRes)=>{
            if(finalRes.status){
                iziToast.show({
                    title:"Success",
                    message:finalRes.msg,
                    position:'topRight'
                })
            }else{
                iziToast.error({
                    title:"Error",
                    message:finalRes.msg,
                    position:'topRight'
                })
            }
        })
        .catch((error)=>{
            iziToast.error({
                title:"Error",
                message:error.response?.data?.msg || error.message || "Profile update failed.",
                position:'topRight'
            })
        })
    }

    let handleChangePassword=(e) =>{
        e.preventDefault()
        // alert()
        let obj={
            oldPassword:e.target.oldPassword.value,
            newPassword:e.target.newPassword.value,
            confirmPassword:e.target.confirmPassword.value
        }
        axios.put(`${apiBaseUrl}auth/change-password`,obj)
        .then((res)=>res.data)
        .then((finalRes)=>{
            if(finalRes.status){
                iziToast.show({
                    tilte:"Success",
                    message:finalRes.msg,
                    position:'topRight'
                })
            }else{
                iziToast.error({
                    tilte:'Error',
                    message:finalRes.msg,
                    position:'topRight'
                })
            }
        })
    }

  return (
    <>
    <BreadCrumbs title={'/profile'} title1={''} />
    <section className=' max-w-[1100px] mx-auto grid grid-cols-[30%_68%] gap-[2%] mt-10'>
        <div className='shadow-lg h-[310px] grid grid-rows-2 gap-5'>
            <figure className='grid grid-rows-1 justify-center py-5'>
                <img src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/users/59c32aee-61e4-4868-b27c-e9339ab54e9a-1670132624.jpg" alt="" className='rounded-[50%] w-[80px]' />
                <p className='text-center'>Admin</p>
            </figure>
            <article className='bg-gray-200'>               
                    <h1 className='font-bold p-3 '>contact information</h1>
                    <p className='flex items-center gap-2 p-2' ><FaMobile />1234567890</p>
                    <p className='flex items-center gap-2 p-2' ><IoMdMail />xyz@gmail.com</p>
            </article>
        </div>
        <div className='shadow-lg'>
            <div className='w-[700px] mx-auto flex gap-10 border-b-1 border-b-gray-400 mt-10'>
                
                <button onClick={()=>setactiveTab("profile")} className={`text-xl p-1.5 hover:text-purple-700 hover:border-b-4 ${activeTab==="profile" ? "active" : ""}`}>Edit Profile 
                </button> 
                <button onClick={()=>setactiveTab("password")} className={`text-xl p-1.5 hover:text-purple-700 hover:border-b-4 ${activeTab==="password" ? "active" : ""}`}>Change Password
                </button>
                                
            </div>
            {
                activeTab==="profile" &&(
              
                <div className='p-10'> 
                    <form onSubmit={handleProfile} action="" ref={formRef}>
                        <div className='flex gap-5 w-[40%_60%]'>
                       <div>
                         <h1>Choose Image</h1>
                         <input className='w-full h-[236px] border-1 border-gray-400' type="file" name="image" id="" />
                       </div>
                       <div>
                        <label htmlFor="">Name
                            <input className=' w-[100%] h-12 pl-3 border-1 border-gray-500 rounded-[8px] mb-5' type="text" name='name' placeholder='Name' required />
                        </label>
                        <label htmlFor="">Email
                            <input className=' w-[100%] h-12 pl-3 border-1 border-gray-500 rounded-[8px] mb-5' type="email" name='email' placeholder='Email' required />
                        </label>
                        <label htmlFor="">Mobile Number
                            <input className=' w-[100%] h-12 pl-3 border-1 border-gray-500 rounded-[8px]' type="tel" name='mobile' placeholder='Mobile Number' required />
                        </label>
                       </div>
                       </div>
                       <button className='mt-5 p-3 text-white bg-purple-700 rounded-[8px] cursor-pointer' type='submit' onClick={handleClick}>Update Profile</button>
                </form>
                </div>
            
                )
            }
            {
                activeTab==="password" &&(
                     <div className='p-10'>
                    <form onSubmit={handleChangePassword} className='p-5' action="" ref={formRef}>
                        <label htmlFor="">Current Password
                            <input className='block w-[100%] h-12 pl-3 border-1 border-gray-500 rounded-[8px] mb-5' type="password" name='oldPassword' placeholder='Current Password' required />
                        </label>
                        <label htmlFor="">New Password
                            <input className='block w-[100%] h-12 pl-3 border-1 border-gray-500 rounded-[8px] mb-5' type="password" name='newPassword' placeholder='New Password' required />
                        </label>
                        <label htmlFor="">Confirm Password
                            <input className='block w-[100%] h-12 pl-3 border-1 border-gray-500 rounded-[8px]' type="password" name='confirmPassword' placeholder='Confirm Password' required />
                        </label>
                        <button className='mt-5 p-3 text-white bg-purple-700 rounded-[8px] cursor-pointer' type='submit' onClick={handleClick}>Change Password</button>
                    </form>
            </div>
                )
            }
           
        </div>
    </section>
    </>
  )
}
