import React, { createContext, useState } from 'react'
export let globalContext=createContext()

export default function ContextApi({children}) {
    let [cart,setCart]=useState([])
    let [whishlist,setWhilist]=useState([])
    let obj={cart,setCart,whishlist,setWhilist}

  return (
    <globalContext.Provider value={obj}>
      {children}
    </globalContext.Provider >
  )
}
