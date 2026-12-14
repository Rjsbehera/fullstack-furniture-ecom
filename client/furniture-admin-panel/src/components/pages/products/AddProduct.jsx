import React, { useEffect, useState } from 'react'
import BreadCrumbs from '../../common/BreadCrumbs'
import { useDropzone } from 'react-dropzone'
import ReactQuill from 'react-quill-new'
import "react-quill-new/dist/quill.snow.css"
import { useNavigate, useParams } from 'react-router'
import axios from 'axios'
import iziToast from 'izitoast'
import { FaCloudArrowUp } from 'react-icons/fa6'


function NoPreview({ text = 'Click to upload image' }) {
  return (
    <div className='flex flex-col items-center gap-2 text-slate-400'>
      <FaCloudArrowUp className='text-3xl' />
      <p className='text-sm font-medium text-slate-500'>No Preview</p>
      <p className='text-xs'>{text}</p>
    </div>
  )
}

export default function AddProduct() {
  // const [file, setFile] = useState(null)

  // const { getRootProps, getInputProps } = useDropzone({
  //   accept: {
  //     "image/*": [],
  //   },
  //   multiple: true,
  //   onDrop: (acceptedfiles) => {
  //     setFile(
  //       (acceptedfiles[0], {
  //         preview: URL.createObjectURL(acceptedfiles[0]),
  //       })
  //     )
  //   }
  // })

  // const removeFile = () => {
  //   setFile(null)
  // }

  const [description, setDescription] = useState("")

  const modules = {
    toolbar: [
      [{ header: [1, 2, false] }],
      ["bold", "italic", "underline", "link"],
      [{ list: "ordered" }, { list: "bullet" }],
      ["clean"],
    ],
  }

  let [imagePreview, setImagePreview] = useState(null)
  let [backimagePreview, setBackimagePreview] = useState(null)
  let [galleryimagePreview, setGalleryimagePreview] = useState([])
  let [imageFile, setImageFile] = useState(null)
  let [backimageFile, setBackimageFile] = useState(null)
  let [galleryimageFiles, setGalleryimageFiles] = useState([])

  let showImagePreview = (e) => {
    let file = e.target.files[0]
    setImagePreview(file ? URL.createObjectURL(file) : '')
    // setImageFile(file)
  }
  let showBackImagePreview = (e) => {
    let file = e.target.files[0]
    setBackimagePreview(file ? URL.createObjectURL(file) : '')
    // setBackimageFile(file)
  }
  let showGalleryPreview = (e) => {
    let files = Array.from(e.target.files);
    setGalleryimagePreview(files.map((file) => URL.createObjectURL(file)));
    // setGalleryimageFiles(files)
  }

  // let removeImage = () => {
  //   setImagePreview(null)
  //   setImageFile(null)
  // }
  // let removeBackimage = () => {
  //   setBackimagePreview(null)
  //   setBackimageFile(null)
  // }
  // let removeGalleryimage = () => {
  //   galleryimagePreview.forEach((preview) => URL.revokeObjectURL(preview))
  //   setGalleryimagePreview([])
  //   setGalleryimageFiles([])
  // }

  let apiBaseUrl = import.meta.env.VITE_APIBASEPATH
  let [parentCategory, setParentCategory] = useState([])
  let [subCategoryData, setSubCategoryData] = useState([])
  let [subSubCategoryData, setSubSubCategoryData] = useState([])
  let [materialData, setMaterialData] = useState([])
  let [colorData, setColorData] = useState([])
  let [editData, setEditData] = useState(null)

  let Navigate = useNavigate()
  let getParent = () => {
    axios.get(`${apiBaseUrl}products/parent`)
      .then((res) => res.data)
      .then((finslRes) => {
        setParentCategory(finslRes.data)
      })
  }

  let getSubCategory = (e) => {
    let parantId = e.target.value
    axios.get(`${apiBaseUrl}products/sub-category/${parantId}`)
      .then((res) => res.data)
      .then((finslRes) => {
        setSubCategoryData(finslRes.data)
      })
  }
  let getSubSubCategory = (e) => {
    let subcatId = e.target.value
    axios.get(`${apiBaseUrl}products/sub-sub-category/${subcatId}`)
      .then((res) => res.data)
      .then((finslRes) => {
        setSubSubCategoryData(finslRes.data)
      })
  }

  let editgetSubCategory = (parantId) => {
    axios.get(`${apiBaseUrl}products/sub-category/${parantId}`)
      .then((res) => res.data)
      .then((finslRes) => {
        setSubCategoryData(finslRes.data)
      })
  }
  let editgetSubSubCategory = (subcatId) => {
    axios.get(`${apiBaseUrl}products/sub-sub-category/${subcatId}`)
      .then((res) => res.data)
      .then((finslRes) => {
        setSubSubCategoryData(finslRes.data)
      })
  }

  let getMaterial = () => {
    axios.get(`${apiBaseUrl}products/materials`)
      .then((res) => res.data)
      .then((finslRes) => {
        setMaterialData(finslRes.data)
      })
  }
  let getColor = () => {
    axios.get(`${apiBaseUrl}products/colors`)
      .then((res) => res.data)
      .then((finslRes) => {
        setColorData(finslRes.data)
      })
  }

  let handleProduct = (e) => {
    e.preventDefault()
    let formData = new FormData(e.target)
    axios.post(`${apiBaseUrl}products/create`, formData)
      .then((res) => res.data)
      .then((finalRes) => {
        // console.log(finalRes)
        if (finalRes.status) {
          iziToast.show({
            title: 'Success',
            message: finalRes.message,
            position: 'topRight', // Options: topRight, topLeft, bottomRight, bottomLeft, topCenter, bottomCenter, center
            color: 'green'
          });
          Navigate('/products/viewproducts')
        }
        else {
          iziToast.error({
            title: 'Error',
            message: getErrorMessage(finalRes.error),
            position: 'topRight',
            color: 'red'
          });
        }
      })
  }

  let { id } = useParams()
  useEffect(() => {
    if (id) {
      axios.get(`${apiBaseUrl}products/details/${id}`)
        .then((res) => res.data)
        .then((finalRes) => {
          setEditData(finalRes.data)
          editgetSubCategory(finalRes.data.parent._id)
          editgetSubSubCategory(finalRes.data.subcategory._id)
          setImagePreview(finalRes.path + finalRes.data.image)
          setBackimagePreview(finalRes.path + finalRes.data.backimage)
          let galleryImage = finalRes.data.gallery.map((image) => finalRes.path + image)
          setGalleryimagePreview(galleryImage)
        })
    }else{
      setEditData(null)
      setImagePreview('')
      setBackimagePreview('')
      setGalleryimagePreview('')
    }
  }, [id])

  useEffect(() => {
    getParent()
    getMaterial()
    getColor()
  }, [])



  const inputClass = 'block w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 shadow-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100'
  const labelClass = 'mb-1.5 block text-sm font-medium text-slate-700'
  const uploadBoxClass = 'flex h-48 w-full cursor-pointer items-center justify-center overflow-hidden rounded-md border-2 border-dashed border-slate-300 bg-slate-50 p-2 transition hover:border-indigo-400 hover:bg-indigo-50/40'

  return (
    <>
      <BreadCrumbs title={'/products'} title1={'/add product'} />

      <div className="w-full px-6 py-6  ">
        <form onSubmit={handleProduct}>
          <div className="grid grid-cols-3 gap-[10px] ">
            <div className="for-images ">
              {/* <div className="w-full">
                <label className="font-semibold mb-2 block">
                  Product Image
                </label>
                <div

                  className="relative border-2 border-dashed border-gray-300 rounded-lg h-40 flex justify-center items-center cursor-pointer overflow-hidden"
                >
                  
                  <input type="file" name="image" accept='image/*' onChange={showImagePreview} />
                  {imagePreview ? (
                    <img src={imagePreview} alt="" className="absolute inset-0 w-full h-full object-cover" />

                  ) : (
                  ''  
                  )}
                  
                  {
                    imagePreview ? (
                      <div className="absolute inset-0 bg-black/60 flex flex-col justify-center items-center text-white">
                        <p className="font-semibold">{imageFile.name}</p>
                        <button type="button" onClick={removeImage} className="mt-4 border border-white px-5 py-2 hover:bg-white hover:text-black"> REMOVE </button>
                      </div>
                    ) : (
                      ''
                    )
                  }
                </div>
              </div>
              <div className="w-full">
                <label className="font-semibold mb-2 block">
                  Back Image
                </label>

                <div className="relative border-2 border-dashed border-gray-300 rounded-lg h-40 flex justify-center items-center cursor-pointer overflow-hidden"
                >
                  <input type="file" name="backimage" accept='image/*' onChange={showBackImagePreview} />
                  
                  {backimagePreview ? (
                    <img src={backimagePreview} alt="" className="absolute inset-0 w-full h-full object-cover" />
                  ) : (
                    
                    ''
                  )}

                  {
                    backimagePreview ? (
                      <div className="absolute inset-0 bg-black/60 flex flex-col justify-center items-center text-white">
                        <p className="font-semibold">{backimageFile.name}</p>
                        <button type="button" onClick={removeBackimage} className="mt-4 border border-white px-5 py-2 hover:bg-white hover:text-black"> REMOVE </button>
                      </div>
                    ) : (
                      ''
                    )
                  }
                </div>
              </div>

              <div className="w-full">
                <label className="font-semibold mb-2 block">
                  Gallery Image
                </label>

                <div className="relative border-2 border-dashed border-gray-300 rounded-lg h-40 flex justify-center items-center cursor-pointer overflow-hidden"
                >
                  <input type="file" name="gallery" accept='image/*' onChange={showGalleryPreview} multiple />
                  
                  {galleryimagePreview.length > 0 && (
                    <div className='mt-3 grid grid-cols-4 gap-2'>
                      {galleryimagePreview.map((src, index) => {
                        return (
                          <div key={index} className='aspect-square overflow-hidden rounded-md border border-slate-200 bg-slate-50'>
                            <img src={src} alt={`Gallery ${index + 1}`} className='h-full w-full object-cover' />
                          </div>
                        );
                      })}
                    </div>

                  )}
                  {
                    galleryimagePreview.length > 0 ? (
                      <div className="absolute inset-0 bg-black/60 flex flex-col justify-start items-center text-white">
                        <p className="font-semibold">{galleryimageFiles.map((file) => file.name).join(', ')}</p>
                        <button type="button" onClick={removeGalleryimage} className=" border border-white px-2 py-1 ml-[70%] hover:bg-white hover:text-black"> REMOVE </button>
                      </div>
                    ) : (
                      ''
                    )
                  }

                </div>
              </div> */}
              <div className="w-full">
              <span className={labelClass}>Main Image</span>
              <label className={uploadBoxClass}>
                <input type="file" name='image' accept='image/*' className='hidden' onChange={showImagePreview} />
                {imagePreview ? (
                  <img src={imagePreview} alt='Main Preview' className='h-full w-full object-contain' />
                ) : (
                  <NoPreview />
                )}
              </label>
            </div>

            <div className="w-full">
              <span className={labelClass}>Back Image</span>
              <label className={uploadBoxClass}>
                <input type="file" name='backimage' accept='image/*' className='hidden' onChange={showBackImagePreview} />
                {backimagePreview ? (
                  <img src={backimagePreview} alt='Back Preview' className='h-full w-full object-contain' />
                ) : (
                  <NoPreview />
                )}
              </label>
            </div>

            <div className="w-full">
              <span className={labelClass}>Gallery Images</span>
              <label className={`${uploadBoxClass} !h-28`}>
                <input type="file" name='gallery' accept='image/*' multiple className='hidden' onChange={showGalleryPreview} />
                <NoPreview text='Click to upload multiple images' />
              </label>
              {galleryimagePreview.length > 0 && (
                <div className='mt-3 grid grid-cols-4 gap-2'>
                  {galleryimagePreview.map((src, index) => {
                    return (
                      <div key={index} className='aspect-square overflow-hidden rounded-md border border-slate-200 bg-slate-50'>
                        <img src={src} alt={`Gallery ${index + 1}`} className='h-full w-full object-cover' />
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
            </div>
            <div className="middle">
              <div className="mb-5">
                <label
                  htmlFor="Prodct_Name"
                  className="block  text-md font-medium text-gray-900 text-[#76838f]"
                >
                  Prodct Name
                </label>
                <input name='name'
                defaultValue={editData?.name || ''}
                  type="text"
                  className="text-[15px] border-2 shadow-sm border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full py-2 px-3"
                  placeholder="Prodct Name"
                />
              </div>
              <div className="mb-5">
                <label
                  htmlFor="categoryName"
                  className="block  text-md font-medium text-gray-900 text-[#76838f]"
                >
                  Select Sub Category
                </label>
                <select onChange={getSubSubCategory}
                  name="subcategory"
                  className="text-[15px] text-[#76838f] border-2 shadow-sm border-gray-300 text-gray-900 text-sm rounded-lg block w-full py-2 px-3"
                >
                  <option value="">Nothing Selected</option>
                  {
                    subCategoryData.map((obj, index) => {
                      return (
                        <option selected={editData?.subcategory?._id==obj._id} value={obj._id} key={obj._id} >{obj.name}</option>
                      )
                    })
                  }
                </select>
              </div>
              <div className="mb-5">
                <label
                  htmlFor="categoryName"
                  className="block  text-md font-medium text-gray-900 text-[#76838f]"
                >
                  Select Meterial
                </label>
                <select
                  name="materials"
                  multiple
                  className="text-[15px] text-[#76838f] border-2 shadow-sm border-gray-300 text-gray-900 text-sm rounded-lg block w-full py-2 px-3"
                >
                  <option value="">Nothing Selected</option>
                  {
                    materialData.map((obj, index) => {
                      return (
                        <option selected={editData?.materials?.some((materilObj)=>materilObj._id==obj._id)} value={obj._id} key={obj._id} >{obj.name}</option>
                      )
                    })
                  }
                </select>
              </div>
              <div className="mb-5">
                <label
                  htmlFor="categoryName"
                  className="block  text-md font-medium text-gray-900 text-[#76838f]"
                >
                  Select Prodcut Type
                </label>
                <select
                  name="producttype"
                  className="text-[15px] text-[#76838f] border-2 shadow-sm border-gray-300 text-gray-900 text-sm rounded-lg block w-full py-2 px-3"
                >
                  <option value="">Nothing Selected</option>
                  <option value="Featured" selected={editData?.producttype=='Featured' } >Featured</option>
                  <option value="New Arrival" selected={editData?.producttype=='New Arrival'} >New Arrival</option>
                  <option value="Onsale" selected={editData?.producttype=='Onsale' } >Onsale</option>
                </select>
              </div>
              {/* <div className="mb-5">
          <label
            htmlFor="categoryName"
            className="block  text-md font-medium text-gray-900 text-[#76838f]"
          >
            Is Top Rated
          </label>
          <select
            name="Rated"
            className="text-[15px] text-[#76838f] border-2 shadow-sm border-gray-300 text-gray-900 text-sm rounded-lg block w-full py-2 px-3"
          >
            <option value="">Nothing Selected</option>
            <option value="">Yes</option>
            <option value="">No</option>
          </select>
        </div> */}
              <div className="mb-5">
                <label
                  htmlFor="categoryName"
                  className="block  text-md font-medium text-gray-900 text-[#76838f]"
                >
                  Actual Price
                </label>
                <input
                  type="text"
                  name="actualprice"
                  defaultValue={editData?.actualprice || ''}
                  className="text-[15px] border-2 shadow-sm border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full py-2 px-3"
                  placeholder="Actual Price"
                />
              </div>
              <div className="mb-5">
                <label
                  htmlFor="categoryName"
                  className="block  text-md font-medium text-gray-900 text-[#76838f]"
                >
                  Total In Stocks
                </label>
                <input
                  type="text"
                  name="stocks"
                  defaultValue={editData?.stocks || ''}
                  className="text-[15px] border-2 shadow-sm border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full py-2 px-3"
                  placeholder="Total In Stocks"
                />
              </div>
            </div>
            <div className="right-items">
              <div className="mb-5">
                <label
                  htmlFor="categoryName"
                  className="block  text-md font-medium text-gray-900 text-[#76838f]"
                >
                  Select Parent Category
                </label>
                <select onChange={getSubCategory}
                  name="parent"
                  className="text-[15px] text-[#76838f] border-2 shadow-sm border-gray-300 text-gray-900 text-sm rounded-lg block w-full py-2 px-3"
                >
                  <option value="">Nothing Selected</option>
                  {
                    parentCategory.map((obj, index) => {
                      return (
                        <option selected={editData?.parent?._id==obj._id} value={obj._id} key={obj._id} >{obj.name}</option>
                      )
                    })
                  }
                </select>
              </div>
              <div className="mb-5">
                <label
                  htmlFor="categoryName"
                  className="block  text-md font-medium text-gray-900 text-[#76838f]"
                >
                  Select Sub Sub Category
                </label>
                <select
                  name="subsubcategory"
                  className="text-[15px] text-[#76838f] border-2 shadow-sm border-gray-300 text-gray-900 text-sm rounded-lg block w-full py-2 px-3"
                >
                  <option value="">Nothing Selected</option>
                  {
                    subSubCategoryData.map((obj, index) => {
                      return (
                        <option selected={editData?.subsubcategory?._id==obj._id} value={obj._id} key={obj._id} >{obj.name}</option>
                      )
                    })
                  }
                </select>
              </div>
              <div className="mb-5">
                <label
                  htmlFor="categoryName"
                  className="block  text-md font-medium text-gray-900 text-[#76838f]"
                >
                  Select Color
                </label>
                <select
                  name="colors"
                  multiple
                  className="text-[15px] text-[#76838f] border-2 shadow-sm border-gray-300 text-gray-900 text-sm rounded-lg block w-full py-2 px-3"
                >
                  <option value="">Nothing Selected</option>
                  {
                    colorData.map((obj, index) => {
                      return (
                        <option selected={editData?.colors?.some((colorObj)=>colorObj._id==obj._id)} value={obj._id} key={obj._id} >{obj.name}</option>
                      )
                    })
                  }
                </select>
              </div>
              <div className="mb-5">
                <label
                  htmlFor="categoryName"
                  className="block  text-md font-medium text-gray-900 text-[#76838f]"
                >
                  Is Best Selling
                </label>
                <select
                  name="bestselling"
                  className="text-[15px] text-[#76838f] border-2 shadow-sm border-gray-300 text-gray-900 text-sm rounded-lg block w-full py-2 px-3"
                >
                  <option value="" >Nothing Selected</option>
                  <option value="true" selected={editData?.bestselling==true ? true : false} >Yes</option>
                  <option value="false" selected={editData?.bestselling==false ? true : false} >No</option>
                </select>
              </div>
              {/* <div className="mb-5">
          <label
            htmlFor="categoryName"
            className="block  text-md font-medium text-gray-900 text-[#76838f]"
          >
            Is Upsell
          </label>
          <select
            name="Upsell"
            className="text-[15px] text-[#76838f] border-2 shadow-sm border-gray-300 text-gray-900 text-sm rounded-lg block w-full py-2 px-3"
          >
            <option value="">Nothing Selected</option>
            <option value="">Yes</option>
            <option value="">No</option>
          </select>
        </div> */}
              <div className="mb-5">
                <label
                  htmlFor="categoryName"
                  className="block  text-md font-medium text-gray-900 text-[#76838f]"
                >
                  Sale Price
                </label>
                <input
                  type="text"
                  className="text-[15px] border-2 shadow-sm border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full py-2 px-3"
                  placeholder=" Sale Price"
                  name="salesprice"
                  defaultValue={editData?.salesprice || ''}
                />
              </div>
              <div className="mb-5">
                <label
                  htmlFor="categoryName"
                  className="block  text-md font-medium text-gray-900 text-[#76838f]"
                >
                  Order
                </label>
                <input
                  type="text"
                  className="text-[15px] border-2 shadow-sm border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full py-2 px-3"
                  placeholder="Order"
                  name="order"
                  defaultValue={editData?.order || ''}
                />
              </div>
            </div>
          </div >
          <div className="py-[40px]">
            <label
              htmlFor="categoryImage"
              className="block  text-md font-medium text-gray-900 text-[#76838f]"
            >
              Description
            </label>
            <textarea name='description' defaultValue={editData?.description || ''} className='w-full h-40 bg-white border-2 shadow-sm border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full py-2 px-3' placeholder='Description' />
            {/* <ReactQuill
              name='description'
              theme="snow"
              value={description}
              onChange={setDescription}
              modules={modules}
              className='h-40 bg-white' /> */}

          </div>
          <button type='submit' className=" mt-5 text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 ">
            {
              id ? 
              "Update Product"
              :
              "Add Product"
            }
          </button>
        </form >
      </div >
    </>
  )
}
