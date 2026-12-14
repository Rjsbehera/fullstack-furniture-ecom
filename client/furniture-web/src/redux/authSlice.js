import { createSlice } from "@reduxjs/toolkit";
import Cookies from "js-cookie";


let authSlice = createSlice({
    name: 'auth',
    initialState: {
        token: Cookies.get("TOKEN") ? Cookies.get("TOKEN") : null
    },
    reducers: {
        setCredential: (state, action) => {
            state.token = action.payload.token
            Cookies.set("TOKEN", state.token)
        },
        clearCredential: (state) => {
            state.token = null
            Cookies.remove("TOKEN")
        }
    }
})

export const { setCredential, clearCredential } = authSlice.actions
export default authSlice.reducer