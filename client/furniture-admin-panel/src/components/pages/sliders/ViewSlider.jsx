import React, { useEffect, useState } from 'react'
import BreadCrumbs from '../../common/BreadCrumbs'
import { IoIosFunnel } from "react-icons/io";
import { BiPencil } from "react-icons/bi";
import axios from 'axios';

const sliders = [
  {id:1, name: 'Neil Sims', slug: 'https://packshifts.in/images/iso.png',order:1, status: 'Active' },
  {id:2, name: 'Neil Sims ', slug: 'https://packshifts.in/images/iso.png',order:1, status: 'Active' },
]

export default function ViewSlider() {
  let apiBaseUrl = import.meta.env.VITE_APIBASEPATH
  let [data, setData] = useState([])
  let [path, setPath] = useState('')

   let getSliderData = () => {
    axios.get(`${apiBaseUrl}slider/view`)
      .then((res) => res.data)
      .then((finalRes) => {
        setData(finalRes.data)
        setPath(finalRes.path)
      })
  }
  // console.log(data)

  useEffect(() => {
    getSliderData()
  }, [])

  return (
    <>
      <BreadCrumbs title={'/sliders'} title1={'/view slider'} />

     <div className='max-w-full mx-auto border-2 border-slate-100 mt-5 py5'>
             <div className='bg-slate-100 flex justify-between items-center border-b-1 border-slate-100 px-5'>
               <div>
                 <h1 className='text-2xl font-bold'>View Slider</h1>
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
               <th className='text-left py-3'>Name</th>
               <th className='text-left py-3'>Image</th>
               <th className='text-left py-3'>order</th>
               <th className='text-left py-3'>Status</th>
               <th className='text-left py-3'>Action</th>
                </tr>
              </thead>
              <tbody>
               {
                 data.map((slider)=>(
                   <tr key={slider._id} className='hover:bg-gray-50'>
                 <td className='py-4 text-center'>
                   <input type="checkbox" />
                 </td>
                 <td>{slider.title}</td>
                 <td><img width={40} src={path + slider.image} alt="image" /></td>
                 <td>{slider.order}</td>
                 <td><span className={`px-3 py-1 rounded-full text-sm text-white ${slider.status ? "bg-green-500" : "bg-red-500"}`}>{slider.status ? "Active" : "Inactive"}</span></td>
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
