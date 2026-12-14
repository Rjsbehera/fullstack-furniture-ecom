import React, { useRef } from 'react'
import BreadCrumbs from '../../common/BreadCrumbs'
import axios from 'axios'
import iziToast from 'izitoast'
import { useNavigate } from 'react-router'

export default function AddSlider() {
  const formRef=useRef()
            const handleClick=()=>{
                formRef.current.reportValidity()
        
                }

  let Navigate = useNavigate()
  let apiBaseUrl = import.meta.env.VITE_APIBASEPATH
  let handleSlider = (e) => {
    e.preventDefault()
    let formData = new FormData(e.target)
    axios.post(`${apiBaseUrl}slider/create`, formData)
      .then((res) => res.data)
      .then((finalRes) => {
        console.log(finalRes)
        if (finalRes.status) {
          iziToast.show({
            title: 'Success',
            message: finalRes.message,
            position: 'topRight', // Options: topRight, topLeft, bottomRight, bottomLeft, topCenter, bottomCenter, center
            color: 'green'
          });
          Navigate('/sliders/viewslider')
        }
        else {
          iziToast.error({
            title: 'Error',
            message: finalRes.error.name,
            position: 'topRight',
            color: 'red'
          });
        }
      })
  }



  return (
    <>
      <BreadCrumbs title={'/sliders'} title1={'/add slider'} />

      <div className="p-4 sm:p-6 lg:p-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6"> 
          <form onSubmit={handleSlider} ref={formRef}>
             <div>
              <h1>Category Image</h1>
              <div className='grid grid-cols-[35%_60%] gap-[3%]'>
                <div className='border border-slate-200 h-[250px]'>
                  <input type="file" name='image' required/>
                </div>
                <div>
                  <label htmlFor="">Title 
                    <input className='border border-slate-200 rounded-[8px] w-full h-10 mb-3 pl-3' type="text" name='title' required/>
                  </label>
                  <label htmlFor="">Order 
                    <input className='border border-slate-200 rounded-[8px] w-full h-10 mb-3 pl-3' type="number" name='order' required/>
                  </label>
                </div>
              </div>
              <button type='submit' className='mt-5 px-3 py-2 text-white bg-[#7E22CE] rounded-[8px]' onClick={handleClick}>Add Sub Category</button>
             </div>
          </form>
        </div>
      </div>
    </>
  )
}
