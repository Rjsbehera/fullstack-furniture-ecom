import React, { useEffect, useRef, useState } from 'react'
import BreadCrumbs from '../../common/BreadCrumbs'
import { useDropzone } from 'react-dropzone'
import { useNavigate, useParams } from 'react-router'
import axios from 'axios'
import iziToast from 'izitoast'
import { FaCloudArrowUp } from 'react-icons/fa6'

export default function AddSubSubCatagorys() {
  const formRef = useRef()
  // const handleClick = () => {
  //   formRef.current.reportValidity()

  // }

  // const [file, setFile] = useState(null)

  // const { getRootProps, getInputProps } = useDropzone({
  //   accept: {
  //     "image/*": [],
  //   },
  //   multiple: false,
  //   onDrop: (acceptedfiles) => {
  //     setFile(
  //       object.assign(acceptedfiles[0], {
  //         preview: URL.createObjectURL(acceptedfiles[0]),
  //       })
  //     )
  //   }
  // })

  function NoPreview({ text = 'Click to upload image' }) {
    return (
      <div className='flex flex-col items-center gap-2 text-slate-400'>
        <FaCloudArrowUp className='text-3xl' />
        <p className='text-sm font-medium text-slate-500'>No Preview</p>
        <p className='text-xs'>{text}</p>
      </div>
    )
  }

  let [imagePreview, setImagePreview] = useState(null)
  let [editData, setEditData] = useState(null)

  let showImagePreview = ((e) => {
    let file = e.target.files[0]
    setImagePreview(file ? URL.createObjectURL(file) : '')
  })

  let apiBaseUrl = import.meta.env.VITE_APIBASEPATH
  let [parentCategory, setParentCategory] = useState([])
  let [subCategoryData, setSubCategoryData] = useState([])

  let Navigate = useNavigate()
  let getParent = () => {
    axios.get(`${apiBaseUrl}subsubcategory/parent`)
      .then((res) => res.data)
      .then((finslRes) => {
        setParentCategory(finslRes.data)
      })
  }

  let getSubCategory = (e) => {
    let parantId = e.target.value
    axios.get(`${apiBaseUrl}subsubcategory/sub-category/${parantId}`)
      .then((res) => res.data)
      .then((finslRes) => {
        setSubCategoryData(finslRes.data)
      })
  }

  let editgetSubCategory = (parantId) => {
    axios.get(`${apiBaseUrl}subsubcategory/sub-category/${parantId}`)
      .then((res) => res.data)
      .then((finslRes) => {
        setSubCategoryData(finslRes.data)
      })
  }
  let editgetSubSubCategory = (subcatId) => {
    axios.get(`${apiBaseUrl}subsubcategory/sub-sub-category/${subcatId}`)
      .then((res) => res.data)
      .then((finslRes) => {
        setSubSubCategoryData(finslRes.data)
      })
  }

  let handleSubSubCategory = (e) => {
    e.preventDefault()
    let formData = new FormData(e.target)
    axios.post(`${apiBaseUrl}subsubcategory/create`, formData)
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
          Navigate('/subsubcatagory/viewsubsubcatagory')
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

  let { id } = useParams()
  useEffect(() => {
    if (id) {
      axios.get(`${apiBaseUrl}subsubcategory/details/${id}`)
        .then((res) => res.data)
        .then((finalRes) => {
          setEditData(finalRes.data)
          editgetSubCategory(finalRes.data.parent._id)
          editgetSubSubCategory(finalRes.data.subcategory._id)
          setImagePreview(finalRes.path + finalRes.data.image)

        })
    } else {
      setEditData(null)
      setImagePreview('')

    }
  }, [id])

  useEffect(() => {
    getParent()
  }, [])

  return (
    <>
      <BreadCrumbs title={'/sub sub categories'} title1={'/add sub sub category'} />

      <div className="p-4 sm:p-6 lg:p-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <form onSubmit={handleSubSubCategory} action="" ref={formRef}>
            <div>
              <h1>Category Image</h1>
              <div className='grid grid-cols-[35%_60%] gap-[3%]'>
                <div className="w-full">
                  <div
                    className="relative border-2 border-dashed border-gray-300 rounded-lg h-72 flex justify-center items-center cursor-pointer overflow-hidden"
                  >
                    <label>
                      <input type='file' name='image' className='hidden' onChange={showImagePreview} />
                      {imagePreview ? (<img src={imagePreview} alt='Main Image' />) : (<NoPreview />)}
                    </label>
                    {/* {!file ? (
                      <div className="text-center text-gray-500">
                        <svg
                          className="mx-auto h-12 w-12"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2}
                          viewBox="0 0 24 24"
                        >
                          <path d="M12 16V4m0 0l-4 4m4-4l4 4M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2" />
                        </svg>

                        <p className="mt-2">Drag and drop</p>
                      </div>
                    ) : (
                      <>
                        <img
                          src={file.preview}
                          alt=""
                          className="absolute inset-0 w-full h-full object-cover"
                        />

                        <div className="absolute inset-0 bg-black/60 flex flex-col justify-center items-center text-white">
                          <p className="font-semibold">{file.name}</p>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              removeFile();
                            }}
                            className="mt-4 border border-white px-5 py-2 hover:bg-white hover:text-black"
                          >
                            REMOVE
                          </button>
                        </div>
                      </>
                    )} */}
                  </div>
                </div>
                <div>
                  <label htmlFor="">Select Parent Category Name
                    {/* <input className='border border-slate-200 rounded-[8px] w-full h-10 mb-3' type="number" required/> */}
                    <select onChange={getSubCategory} name="parent" id="" className='border border-slate-200 rounded-[8px] w-full h-10 px-3 mb-3'>
                      <option value="">Select Parent Category</option>
                      {
                        parentCategory.map((obj, index) => {
                          return (
                            <option selected={editData?.parent?._id==obj._id} value={obj._id} key={obj._id} >{obj.name}</option>
                          )
                        })
                      }
                    </select>
                  </label>
                  <label htmlFor="">Select Sub Category Name
                    {/* <input className='border border-slate-200 rounded-[8px] w-full h-10 mb-3' type="text" required/> */}
                    <select name="subcategory" id="" className='border border-slate-200 rounded-[8px] w-full h-10 px-3 mb-3'>
                      <option value="">Select Parent Sub Category</option>
                      {
                        subCategoryData.map((parent, index) => {
                          return (
                            <option selected={editData?.subcategory?._id==parent._id} value={parent._id} key={parent._id} >{parent.name}</option>
                          )
                        })
                      }
                    </select>
                  </label>
                  <label htmlFor="">Category Name
                    <input className='border border-slate-200 rounded-[8px] w-full h-10 px-3 mb-3' type="text" name='name' defaultValue={editData?.name} required />
                  </label>
                  <label htmlFor="">Order
                    <input className='border border-slate-200 rounded-[8px] w-full h-10 px-3 mb-3' type="text" name='order' defaultValue={editData?.order} required />
                  </label>
                </div>
              </div>
              <button type='submit' className='mt-5 px-3 py-2 text-white bg-[#7E22CE] rounded-[8px] cursor-pointer' >
                {
                  id ? "Update Sub-Category"
                  :
                  "Add Sub Sub-Category"
                }
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}
