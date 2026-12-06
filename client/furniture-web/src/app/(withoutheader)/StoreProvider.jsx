"use client"
import { useEffect } from 'react'
import { store } from '@/redux/store'
import { Provider } from 'react-redux'
import { LoadCart } from '@/redux/cartSlice'
import { getCartFromStorage, saveCartToStorage } from '@/redux/cartStorage'
import { LoadWhistlist } from '@/redux/whistlistSlice'
import { getWhistlistFromStorage, saveWhistlistToStorage } from '@/redux/whistlistStorage'


export default function StoreProvider({children}) {
  useEffect(() => {
    store.dispatch(LoadCart(getCartFromStorage()))
    store.dispatch(LoadWhistlist(getWhistlistFromStorage()))
    const unsubscribe = store.subscribe(() => {
      const state = store.getState()
      saveCartToStorage(state.cart.cart)
      saveWhistlistToStorage(state.whistlist.Whishlist)
    })

    return unsubscribe
  }, [])

  return (
    <Provider store={store} >
        {children}
    </Provider>
  )
}
