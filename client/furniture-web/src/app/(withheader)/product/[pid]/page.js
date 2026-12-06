import { getProductDetails } from '@/app/api services/product.api'
import React from 'react'
import { notFound } from 'next/navigation'
import SingleProductDetails from '../../components/product-components/SingleProductDetails'
import BreadCrumbs from '../../components/common/BreadCrumbs'

export default async function ProductDetails(req) {
    let {pid}=await req.params
    let response = await getProductDetails(pid)
    let product = response.data

    if (!product) {
      notFound()
    }

    let images = [product.image, product.backimage, ...(Array.isArray(product.gallery) ? product.gallery : [])]
      .filter(Boolean)
      .map((image) => `${response.path ?? ''}${image}`)

    let data = {
      _id: product._id,
      name: product.name,
      image: product.image,
      imagePath: response.path ?? '',
      actualprice: product.actualprice,
      salesprice: product.salesprice,
      title: product.name,
      price: product.salesprice,
      description: product.description,
      thumbnail: images[0],
      images
    }

  return (
    <div>
      <BreadCrumbs title={data.title}/>
      <SingleProductDetails data={data}/>
    </div>
  )
}
