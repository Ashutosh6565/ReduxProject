// import { configureStore } from "@reduxjs/toolkit";
// import counterReducer from "../redux/features/counterSlice";


// export const store = configureStore({
//   reducer: {
//     counter: counterReducer,
//   },
// });


import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./features/counterSlice";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
});
