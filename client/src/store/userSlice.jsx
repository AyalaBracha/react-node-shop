import { createSlice } from "@reduxjs/toolkit"

import {jwtDecode} from 'jwt-decode'

const token=localStorage.getItem("token")
const user=token?token.slice(9):null
const name=user?jwtDecode(user).name:null
const roles=user?jwtDecode(user).roles:null


const initval = {
   name:name,
   roles:roles,
   amount:0
}
const userSlice = createSlice({
    name: "name",
    initialState: initval,
  reducers:{
    update:(state,action)=>{
        state.name=action.payload.name
        state.roles=action.payload.roles
      
    },
    change:(state,action)=>{
      state.amount+=action.payload.amount
    },
    changeMin:(state,action)=>{
      state.amount-=1
    },
    changeZero:(state,action)=>{
      state.amount=0
    }
  }
})
export const { update,change,changeMin,changeZero} = userSlice.actions
export default userSlice.reducer