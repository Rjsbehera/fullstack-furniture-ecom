import { createSlice } from "@reduxjs/toolkit";


export let cartSlice= createSlice({
    name:"cart",
    initialState:{
        cart:[]
    },
    reducers:{
        LoadCart:(state,action)=>{
            state.cart=Array.isArray(action.payload) ? action.payload : []
        },
        ClearCart:(state)=>{
            state.cart=[]
        },
        AddToCart:(state,action)=>{
            let existingItem=state.cart.find((item)=>item._id===action.payload._id)
            if(existingItem){
                existingItem.quantity+=1
            }else{
                state.cart.push({...action.payload,quantity:1})
            }
        },
        RemoveCart:(state,action)=>{
            state.cart=state.cart.filter((item)=>item._id!==action.payload)
        },
        UpdateCartQuantity:(state,action)=>{
            let quantity=Number(action.payload.quantity)
            if(!Number.isFinite(quantity) || quantity<1){
                return
            }

            let item=state.cart.find((cartItem)=>cartItem._id===action.payload.id)
            if(item){
                item.quantity=Math.floor(quantity)
            }
        }
    }
})
export const {LoadCart,ClearCart,AddToCart,RemoveCart,UpdateCartQuantity}=cartSlice.actions
export default cartSlice.reducer