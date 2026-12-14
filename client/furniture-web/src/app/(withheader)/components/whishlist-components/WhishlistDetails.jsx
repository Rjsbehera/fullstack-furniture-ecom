"use client"

import { useEffect, useState } from 'react'
import { RiDeleteBin5Line } from "react-icons/ri";
import { useDispatch, useSelector } from 'react-redux'
import { AddToCart } from '@/redux/cartSlice'
import { RemoveWhistlist } from '@/redux/whistlistSlice'

export default function WhishlistDetails() {
    return (
        <>
            <section className='w-full mt-10 mb-15'>
                <div className='max-w-[1140px] mx-auto px-3'>
                    <WhishlistCart/>
                </div>
            </section>
        </>
    )
}


function WhishlistCart() {
    const [hasMounted, setHasMounted] = useState(false)
    const dispatch = useDispatch()
    const whistlist = useSelector((state) => state.whistlist.Whishlist)

    useEffect(() => {
        setHasMounted(true)
    }, [])

    return (
        <div className='max-w-[1140px] mx-auto px-3'>
            <div className='w-full'>
                <table className='w-full'>
                    <thead>
                        <tr className='bg-[#F2F2F2] flex justify-around items-center py-2 border-b-2 border-b-[#C09578]'>
                            <th>Delete</th>
                            <th>Image</th>
                            <th>Product</th>
                            <th>Price</th>
                            <th>Stock Status</th>
                            <th>Add To Cart</th>
                        </tr>
                    </thead>
                    <tbody>
                        {!hasMounted || whistlist.length === 0 ? (
                            <tr>
                                <td className='py-8 text-center' colSpan={6}>Your wishlist is empty.</td>
                            </tr>
                        ) : (
                            whistlist.map((item) => (
                                <tr className='w-full flex justify-evenly items-center border border-gray-200' key={item._id}>
                                    <td className='text-xl text-[#C09578] cursor-pointer'>
                                        <button
                                            type='button'
                                            aria-label={`Remove ${item.name ?? item.title} from wishlist`}
                                            onClick={() => dispatch(RemoveWhistlist(item._id))}
                                        >
                                            <RiDeleteBin5Line />
                                        </button>
                                    </td>
                                    <td className='max-w-[180px] p-[10px]'>
                                        <img src={item.imagePath ? item.imagePath + item.image : item.thumbnail} alt={item.name ?? item.title} />
                                    </td>
                                    <td className='text-[14px]'>{item.name ?? item.title}</td>
                                    <td className='text-[15px] font-bold'>Rs. {Number(item.salesprice ?? item.price).toLocaleString('en-IN')}</td>
                                    <td className='text-[14px]'>In Stock</td>
                                    <td className='text-[13px] font-bold'>
                                        <button
                                            type='button'
                                            className='bg-[#C09578] text-white p-2 rounded-sm hover:bg-[#212121] cursor-pointer'
                                            onClick={() => dispatch(AddToCart({
                                                ...item,
                                                name: item.name ?? item.title,
                                                salesprice: item.salesprice ?? item.price
                                            }))}
                                        >
                                            Add To Cart
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
