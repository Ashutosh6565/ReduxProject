// import { createSlice } from "@reduxjs/toolkit";

// export const counteSlicee = createSlice({
//     name : 'counter',
//     initialState : {
//         value : 0,
        
//     },
//     reducers : {
//          increment : (state) => {
//             state.value += 1;
//          },
//          decrement : (state) => {
//             state.value -= 1;
//          }
//         }
// })

// export const  {increment,decrement} = counteSlicee.actions;
// export default counteSlicee.reducer;


import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: "counter",
  initialState: {
    value: 0,
  },
  reducers: {
    increment: (state) => {
      state.value += 1;
    },
    decrement: (state) => {
      state.value -= 1;
    },
    increaseByAmount : (state, action) => {
        state.value += action.payload;
    }
  },
});

// 1:04:06 

export const { increment, decrement, increaseByAmount } = counterSlice.actions;
export default counterSlice.reducer;
