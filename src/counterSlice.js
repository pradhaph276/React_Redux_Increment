import { createSlice } from "@reduxjs/toolkit";


// initial default  state and reducer in slice
const counterSlice=createSlice({
    name:"counter",
    initialState:{value:10},
    reducers:{
        increment:(state)=>{
            state.value +=1
        },

        decrement:(state)=>{
            state.value -=1
        },
    }
})


// action creater generate by the createSlice
export const {increment,decrement}=counterSlice.actions;


export default counterSlice.reducer;

