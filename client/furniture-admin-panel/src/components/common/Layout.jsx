import React from 'react'
import SideBar from './SideBar'
import Header from './Header'
import Footer from './Footer'
import { Navigate, Outlet } from 'react-router'


export default function Layout() {
  if (!localStorage.getItem('adminId')) {
    return <Navigate to="/" replace />
  }

  return (
    <>
    <section className='grid grid-cols-[20%_auto] gap-5'>
        <SideBar />
        <div>
            <Header />
            <Outlet />
            <Footer />
        </div>
    </section>

     
    </>
  )
}
