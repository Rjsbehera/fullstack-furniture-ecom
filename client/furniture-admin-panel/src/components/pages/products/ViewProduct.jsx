import React, { useEffect, useState } from 'react'
import BreadCrumbs from '../../common/BreadCrumbs'
import { IoIosFunnel } from "react-icons/io";
import { BiPencil } from "react-icons/bi";
import { FaEyeSlash } from "react-icons/fa";
import { FaXmark } from "react-icons/fa6";
import axios from 'axios'
import { Link } from 'react-router';
import iziToast from 'izitoast';


export default function ViewProduct() {

  let apiBaseUrl = import.meta.env.VITE_APIBASEPATH
  let [data, setData] = useState([])
  let [path, setPath] = useState('')
  let [ids, setIds] = useState([])
  let [productDetails, setProductDetails] = useState(null)

  let getProducts = () => {
    axios.get(`${apiBaseUrl}products/view`)
      .then((res) => res.data)
      .then((finalRes) => {
        console.log(finalRes)
        setData(finalRes.data)
        setPath(finalRes.path)
        console.log(data)
      })
  }
  // console.log(data)

  useEffect(() => {
    getProducts()
  }, [])

  let getCheckValue = (e) => {
    let checkValue = e.target.value

    if (e.target.checked) {
      setIds([...ids, checkValue])
    }
    else {
      setIds(ids.filter((v) => v != checkValue))
    }
  }

  let allCheck = (e) => {
    if (e.target.checked) {
      let allDataIds = data.map((obj) => obj._id)
      setIds(allDataIds)
    }
    else {
      setIds([])
    }
  }

  let deleteProduct = () => {
    if (ids.length >= 1) {
      axios.post(`${apiBaseUrl}products/delete`, { ids })
        .then((res) => res.data)
        .then((finalRes) => {
          if (finalRes.status) {
            iziToast.show({
              title: "Success",
              message: finalRes.msg,
              position: "topRight",
              color: "green"
            })
            getProducts()
            setIds([])
          }
        })
    }
    else {
      iziToast.error({
        title: "Error",
        message: "Please Select One Checkbox For Delete",
        position: 'topRight',
        color: "red"
      })
    }
  }

  let updateStatus = () => {
    if (ids.length >= 1) {
      axios.post(`${apiBaseUrl}products/change-status`, { ids })
        .then((res) => res.data)
        .then((finalRes) => {
          if (finalRes.status) {
            iziToast.show({
              title: "Success",
              message: finalRes.msg,
              position: "topRight",
              color: "green"
            })
            getProducts()
            setIds([])
          }
        })
    }
    else {
      iziToast.error({
        title: "Error",
        message: "Please Select One Checkbox For Delete",
        position: 'topRight',
        color: "red"
      })
    }
  }

  return (
    <>
      <BreadCrumbs title={'/products'} title1={'/view product'} />

      {/* Hello world */}
      <div className='max-w-full mx-auto border-2 border-slate-100 mt-5 py5'>
        <div className='bg-slate-100 flex justify-between items-center border-b-1 border-slate-100 px-5'>
          <div>
            <h1 className='text-2xl font-bold'>View Sub Category</h1>
          </div>

          <div className=' flex gap-5 p-5 '>
            <button className='bg-blue-700 text-white p-2 rounded text-2xl cursor-pointer'><IoIosFunnel /></button>
            <button className='px-3 py-2 text-white font-fold bg-[#15803D] rounded-[4px] cursor-pointer' onClick={updateStatus}>Change Status</button>
            <button className='px-3 py-2 text-white font-fold bg-[#B91C1C] rounded-[4px] cursor-pointer' onClick={deleteProduct}>Delete</button>
          </div>
        </div>
        <div className='overflow-x-auto'>
          <table className='w-full border-collapse'>
            <thead>
              <tr className='text-gray-600 text-sm'>
                <th className='py-3'>
                  <input type="checkbox" onChange={allCheck} checked={ids.length == data.length} />
                </th>
                <th className='text-left py-3 uppercase'>Sl.No</th>
                <th className='text-left py-3 uppercase'>Image</th>
                <th className='text-left py-3 uppercase'>product name</th>
                <th className='text-left py-3 uppercase'>Category</th>
                <th className='text-left py-3 uppercase'>price</th>
                <th className='text-left py-3 uppercase'>stocks</th>
                <th className='text-left py-3 uppercase'>type</th>
                <th className='text-left py-3 uppercase'>order</th>
                <th className='text-left py-3 uppercase'>Status</th>
                <th className='text-left py-3 uppercase'>Action</th>
              </tr>
            </thead>
            <tbody>
              {
                data.map((obj, index) => (
                  <tr key={obj._id} className='hover:bg-gray-50'>
                    <td className='py-4 text-center'>
                      <input type="checkbox" onChange={getCheckValue} value={obj._id} checked={ids.includes(obj._id)} />
                    </td>
                    <td>{index + 1}</td>
                    <td><img width={40} src={path + obj.image} alt="" /></td>
                    <td>{obj.name}</td>
                    <td>{obj.parent?.name}</td>
                    <td>{obj.actualprice}</td>
                    <td>{obj.stocks}</td>
                    <td>{obj.producttype}</td>
                    <td>{obj.order}</td>
                    <td><span className={`px-3 py-1 rounded-full text-sm text-white ${obj.status ? "bg-green-500" : "bg-red-500"}`}>{obj.status ? "Active" : "Inactive"}</span></td>
                    <td className='flex gap-1 text-center'>
                      <button className='bg-blue-500 text-white p-2 rounded-full hover:bg-blue-600'  ><FaEyeSlash onClick={() => setProductDetails(obj)} /></button>
                      |
                      <button className='bg-blue-500 text-white p-2 rounded-full hover:bg-blue-600'><Link to={`/products/edit/${obj._id}`} ><BiPencil /></Link></button>
                    </td>
                  </tr>
                ))
              }
            </tbody>
          </table>
        </div>
      </div>

      {productDetails && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4' onClick={() => setProductDetails(null)}>
          <div className='bg-white rounded-lg shadow-xl w-full max-w-3xl max-h-[90vh] flex flex-col' onClick={(event) => event.stopPropagation()}>
            <div className='flex justify-between items-center px-5 py-3 border-b bg-slate-100 rounded-t-lg'>
              <h2 className='text-[20px] font-semibold'>Product Details</h2>
              <button type='button' onClick={() => setProductDetails(null)} className='text-gray-500 hover:text-gray-800 text-xl'><FaXmark /></button>
            </div>

            <div className='overflow-y-auto p-5'>
              <div className='flex gap-5 mb-5'>
                <img src={path + productDetails.image} alt='Front' className='w-32 h-32 object-cover rounded-md border' />
                {path + productDetails.backimage && <img src={path + productDetails.backimage} alt='Back' className='w-32 h-32 object-cover rounded-md border' />}
                <div>
                  <h3 className='text-xl font-semibold'>{productDetails.name}</h3>
                  <p className='mt-2'>
                    <span className='text-lg font-semibold text-indigo-600'>₹{productDetails.salesprice}</span>
                    <span className='ml-2 text-sm text-gray-400 line-through'>₹{productDetails.actualprice}</span>
                  </p>
                  <p className={`mt-2 font-semibold ${productDetails.status ? 'text-green-600' : 'text-red-600'}`}>
                    {productDetails.status ? 'Active' : 'Inactive'}
                  </p>
                </div>
              </div>

              <table className='w-full text-sm text-left'>
                <tbody>
                  <tr className='border-b'><th className='py-2 w-[170px] text-gray-600'>Category</th><td>{productDetails.parent?.name}</td></tr>
                  <tr className='border-b'><th className='py-2 text-gray-600'>Sub Category</th><td>{productDetails.subcategory?.name}</td></tr>
                  <tr className='border-b'><th className='py-2 text-gray-600'>Sub Sub Category</th><td>{productDetails.subsubcategory?.name}</td></tr>
                  <tr className='border-b'><th className='py-2 text-gray-600'>Material</th><td>{productDetails.materials.map((item) => item.name).join(', ')}</td></tr>
                  <tr className='border-b'>
                    <th className='py-2 text-gray-600'>Colors</th>
                    <td>
                      <div className='flex gap-3'>
                        {productDetails.colors.map((item) => (
                          <span key={item.name} className='flex items-center gap-1'>
                            <span className='w-4 h-4 rounded-full border'
                              style={{
                                backgroundColor: item.code,

                              }}></span>
                            {item.name}
                          </span>
                        ))}
                      </div>
                    </td>
                  </tr>
                  <tr className='border-b'><th className='py-2 text-gray-600'>Product Type</th><td>{productDetails.producttype}</td></tr>
                  <tr className='border-b'><th className='py-2 text-gray-600'>Best Selling</th><td>{productDetails.bestselling ? 'Yes' : 'No'}</td></tr>
                  <tr className='border-b'><th className='py-2 text-gray-600'>Actual Price</th><td>₹{productDetails.actualprice}</td></tr>
                  <tr className='border-b'><th className='py-2 text-gray-600'>Sale Price</th><td>₹{productDetails.salesprice}</td></tr>
                  <tr className='border-b'><th className='py-2 text-gray-600'>Stock</th><td>{productDetails.stocks}</td></tr>
                  <tr className='border-b'><th className='py-2 text-gray-600'>Order</th><td>{productDetails.order}</td></tr>
                  <tr className='border-b'><th className='py-2 text-gray-600'>Created On</th><td>{new Date(productDetails.date).toLocaleDateString()}</td></tr>
                  <tr className='border-b'><th className='py-2 text-gray-600 align-top'>Description</th><td className='py-2'>{productDetails.description}</td></tr>
                </tbody>
              </table>

              {productDetails.gallery.length > 0 && (
                <div className='mt-4'>
                  <p className='font-semibold text-gray-600 text-sm mb-2'>Gallery</p>
                  <div className='flex flex-wrap gap-3'>
                    {productDetails.gallery.map((image, index) => (
                      <img key={index} src={path + image} alt='' className='w-20 h-20 object-cover rounded-md border' />
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className='flex justify-end px-5 py-3 border-t'>
              <button type='button' onClick={() => setProductDetails(null)} className='text-white bg-slate-500 hover:bg-slate-600 px-5 py-2 rounded-lg text-sm'>Close</button>
            </div>
          </div>
        </div>
      )}
    </>

  )
}
