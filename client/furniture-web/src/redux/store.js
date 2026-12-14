"use client"

import { configureStore } from "@reduxjs/toolkit"
import authSlice from "./authSlice"
import cartReducer  from "./cartSlice"
import whistlistReducer  from "./whistlistSlice"


export let store=configureStore({
    reducer:{
        auth:authSlice,
        cart:cartReducer,
        whistlist:whistlistReducer
    }
})

// import { NextResponse } from 'next/server'

// const protectedRoutes = ['/mydashboard', '/checkOut']

// export function proxy(request) {
//   const { pathname } = request.nextUrl
//   const token = request.cookies.get('TOKEN')?.value
//   const isProtectedRoute = protectedRoutes.some(
//     (route) => pathname === route || pathname.startsWith(`${route}/`)
//   )

//   if (isProtectedRoute && !token) {
//     return NextResponse.redirect(new URL('/login', request.url))
//   }

//   return NextResponse.next()
// }

// export const config = {
//   matcher: ['/mydashboard/:path*', '/checkOut/:path*'],
// }
