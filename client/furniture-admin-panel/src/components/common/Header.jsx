import React from 'react'
import { FiBell, FiSearch, FiUser, FiLogOut } from 'react-icons/fi'
import { VscThreeBars } from "react-icons/vsc";
import { BiSolidUserCircle } from "react-icons/bi";
import { RiProfileFill } from "react-icons/ri";
import { Link, useNavigate } from 'react-router';

export default function Header() {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('adminId')
    navigate('/', { replace: true })
  }

  return (
    <>
    <header className="w-full sticky top-0 bg-white border-b p-3 z-30">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-2">
        <div className="flex items-center gap-3">
          <button className="p-2 rounded-md hover:bg-gray-100">
            <VscThreeBars className="text-xl" />
          </button>
          <h1 className="text-lg font-semibold">Dashboard</h1>
        </div>

        <div className="flex items-center gap-4">
          <label className="relative hidden sm:block">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="search"
              placeholder="Search reports"
              className="pl-10 pr-3 py-2 rounded-2xl border border-gray-200 bg-white text-sm w-56 focus:outline-none focus:ring-2 focus:ring-gray-100"
            />
          </label>

          <button className="p-2 rounded-lg hover:bg-gray-100">
            <FiBell className="text-lg text-gray-600" />
          </button>

          <div className="relative group">
            <button className="flex items-center gap-3 p-1 rounded-full hover:bg-gray-100">
              <img className="w-10 h-10 rounded-full object-cover" src="https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500" alt="Profile" />
              <span className="hidden md:inline-block text-sm font-medium text-gray-700">Admin</span>
            </button>

            <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg opacity-0 invisible group-hover:visible group-hover:opacity-100 transform group-hover:translate-y-0 translate-y-1 transition-all duration-150">
              {/* <div className="px-4 py-3 border-b">
                <p className="text-sm font-semibold text-gray-800">Admin Name</p>
                <p className="text-xs text-gray-500">admin@example.com</p>
              </div> */}
              <Link to={'/profile/profile'}  className="border-b-1 flex items-center gap-2 border-b-gray-300 block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"><BiSolidUserCircle />Profile</Link>
              <Link to={'/companyprofile/companyprofile'}  className="border-b-1 flex items-center gap-2 block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"><RiProfileFill />Company Profile</Link>
              <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-50 flex items-center gap-2">
                <FiLogOut /> Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
    </>
  )
}
