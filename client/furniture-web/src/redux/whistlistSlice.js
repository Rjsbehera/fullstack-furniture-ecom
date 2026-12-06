import { createSlice } from "@reduxjs/toolkit";


export let whistlistSlice= createSlice({
    name:"whistlist",
    initialState:{
        Whishlist:[]
    },
    reducers:{
        LoadWhistlist:(state,action)=>{
            state.Whishlist=Array.isArray(action.payload) ? action.payload : []
        },
        AddToWhistlist:(state,action)=>{
            const alreadySaved=state.Whishlist.some((item)=>item._id===action.payload._id)
            if(!alreadySaved){
                state.Whishlist.push(action.payload)
            }
        },
        RemoveWhistlist:(state,action)=>{
            state.Whishlist=state.Whishlist.filter((item)=>item._id!==action.payload)
        }
    }
})
export const {LoadWhistlist,AddToWhistlist,RemoveWhistlist}=whistlistSlice.actions
export default whistlistSlice.reducer