import { NextResponse } from "next/server"


let protectedRoutes=['/mydashboard','/checkOut']

export function proxy(req){
  let {pathname}=req.nextUrl

  let token=req.cookies.get('TOKEN')?.value

  let isProtectedRoute=protectedRoutes.some((route)=>pathname.startsWith(route))

  if(isProtectedRoute && (token=='' || token==null || token==undefined)){
    let loginUrl=new URL('/login',req.url)

    return NextResponse.redirect(loginUrl)
  }
  return NextResponse.next()
}

// export let config={
//   matcher:['/mydashboard','/checkOut']
// }