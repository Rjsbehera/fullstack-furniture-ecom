import React, { useEffect, useState } from 'react'
import BreadCrumbs from '../../common/BreadCrumbs'
import { IoIosFunnel } from "react-icons/io";
import { BiPencil } from "react-icons/bi";
import axios from 'axios';

const users = [
  {id:1, name: 'Neli Slim', email: 'ava@example.com', mobile: '9876543210', status: 'Active' },
  {id:2, name: 'Neli Slim', email: 'ava@example.com', mobile: '9876543210', status: 'Active' },
  
]

export default function ViewUser() {

  let [data,setData]=useState([])

  let apiBaseUrl = import.meta.env.VITE_WEB_APIBASEPATH
  let getUserData = () => {
    axios.get(`${apiBaseUrl}auth/view`)
      .then((res) => res.data)
      .then((finalRes) => {
        setData(finalRes.viewRes)
      })
  }

  useEffect(() => {
    getUserData()
  }, [])


  return (
    <>
      <BreadCrumbs title={'/view user'} />

      <div className='max-w-full mx-auto border-2 border-slate-100 mt-5 py5'>
        <div className='bg-slate-100 flex justify-between items-center border-b-1 border-slate-100 px-5'>
          <div>
            <h1 className='text-2xl font-bold'>View User</h1>
          </div>

          <div className=' flex gap-5 p-5 '>
            <button className='bg-blue-700 text-white p-2 rounded text-2xl'><IoIosFunnel /></button>
            <button className='px-3 py-2 text-white font-fold bg-[#15803D] rounded-[4px] '>Change Status</button>
            <button className='px-3 py-2 text-white font-fold bg-[#B91C1C] rounded-[4px]'>Delete</button>
          </div>
        </div>
        <div className='overflow-x-auto'>
        <table className='w-full border-collapse'>
         <thead>
           <tr className='text-gray-600 text-sm'>
            <th className='py-3'>
            <input type="checkbox" />
          </th>
          <th className='text-left py-3'>Sl.No</th>
          <th className='text-left py-3'>Name</th>
          <th className='text-left py-3'>Email Id</th>
          <th className='text-left py-3'>Mobile Number</th>
          <th className='text-left py-3'>Status</th>
          <th className='text-left py-3'>Action</th>
           </tr>
         </thead>
         <tbody>
          {
            data.map((user,index)=>(
              <tr key={user._id} className='hover:bg-gray-50'>
            <td className='py-4 text-center'>
              <input type="checkbox" />
            </td>
            <td>{index+1}</td>
            <td>{user.name}</td>
            <td>{user.email}</td>
            <td>{user.mobile}</td>
            <td><span className={`px-3 py-1 rounded-full text-sm text-white cursor-pointer ${user.status ? "bg-green-500" : "bg-red-500"}`}>{user.status ? "Active" : "Inactive"}</span></td>
            <td className='text-center'>
              <button className='bg-blue-500 text-white p-2 rounded-full hover:bg-blue-600'><BiPencil /></button>
            </td>
          </tr>
            ))
          }
         </tbody>
        </table>
        </div>
      </div>
    </>
  )
}
