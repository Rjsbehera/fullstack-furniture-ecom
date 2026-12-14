"use client"
import React, { useState } from 'react'
import Link from 'next/link'
import axios from 'axios'
import { useDispatch } from 'react-redux'
import { useRouter } from 'next/navigation'
import { setCredential } from '@/redux/authSlice'
import iziToast from 'izitoast'

export default function LoginForm() {

  let ApiBaseUrl = process.env.NEXT_PUBLIC_APIBASEURL

  let [isSubmiting, setIsSubmiting] = useState(false)
  let [error, setError] = useState('')
  let Dispatch = useDispatch()
  let router = useRouter()

  let handleLogin = async (e) => {
    e.preventDefault()
    setIsSubmiting(true)
    let obj = {
      email: e.target.email.value,
      password: e.target.password.value
    }
    try {
      let { data: finalRes } = await axios.post(`${ApiBaseUrl}auth/login`, obj)
      if (finalRes.status) {
        if (!finalRes.token) {
          throw new Error("Login response did not include an authentication token")
        }
        setError('')
        iziToast.show({
          title: "Success",
          message: finalRes.msg || "Login successful",
          position: "topRight"
        })
        Dispatch(setCredential({ token: finalRes.token }))
        router.replace('/mydashboard')
      } else {
        setError(finalRes.msg)
        iziToast.error({
          title: "Error",
          message: finalRes.msg,
          position: "topRight"
        })
      }
    } catch (error) {
      let message = error.response?.data?.msg || error.message || "Unable to log in"
      setError(message)
      iziToast.error({
        title: "Error",
        message,
        position: "topRight"
      })
    } finally {
      setIsSubmiting(false)
    }
  }



  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900 dark:text-white">Sign in to your account</h2>
          <p className="mt-2 text-center text-sm text-gray-600 dark:text-gray-300">Welcome back — please enter your details.</p>
        </div>

        <form onSubmit={handleLogin} action="/api/auth/login" method="post" className="mt-8 space-y-6 bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <input type="hidden" name="remember" value="true" />

          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <label htmlFor="email" className="sr-only">Email address</label>
              <input id="email" name="email" type="email" autoComplete="email" required className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 placeholder-gray-500 text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-700 rounded-t-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm" placeholder="Email address" />
            </div>
            <div className="pt-4">
              <label htmlFor="password" className="sr-only">Password</label>
              <input id="password" name="password" type="password" autoComplete="current-password" required className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 placeholder-gray-500 text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-700 rounded-b-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm" placeholder="Password" />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input id="remember_me" name="remember_me" type="checkbox" className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded" />
              <label htmlFor="remember_me" className="ml-2 block text-sm text-gray-900 dark:text-gray-300">Remember me</label>
            </div>

            <div className="text-sm">
              <Link href="/forgot-password" className="font-medium text-indigo-600 hover:text-indigo-500">Forgot your password?</Link>
            </div>
          </div>

          {error ? (
            <p role="alert" className="text-sm text-red-700" aria-live="polite">
              {error}
            </p>
          ) : null}

          <div>
            <button disabled={isSubmiting} type="submit" className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
              {isSubmiting ? "Sign in..." : "Sign in"}
            </button>
          </div>

          <div className="text-center text-sm text-gray-600 dark:text-gray-300">
            Don’t have an account? <Link href="/register" className="font-medium text-indigo-600 hover:text-indigo-500">Register</Link>
          </div>
        </form>
      </div>
    </div>
  )
}
