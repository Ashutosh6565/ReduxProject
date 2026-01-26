import { createSlice } from "@reduxjs/toolkit";
import { Bounce, toast } from "react-toastify";
const initialState = {
  items: JSON.parse(localStorage.getItem("collection")) || [],
};
const collectionSlice = createSlice({
  name: "collection",
  initialState,
  reducers: {
    addToCollcetion: (state, action) => {
      const alredyExixts = state.items.find(
        (item) => item.id === action.payload.id,
      );

      if (!alredyExixts) {
        state.items.push(action.payload);
        localStorage.setItem("collection", JSON.stringify(state.items));
      }
    },

    removeCollection: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
      localStorage.setItem("collection", JSON.stringify(state.items));
    },
    clearCollection: (state) => {
      state.items = [];
      localStorage.removeItem("collection");
    },
    addedToaster: () => {
      toast.success("collection added", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Bounce,
      });
    },
    removeToster: () => {
      toast.error("Remved from collection", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Bounce,
      });
    },
  },
});

export const {
  addToCollcetion,
  removeCollection,
  clearCollection,
  addedToaster,
  removeToster,
} = collectionSlice.actions;
export default collectionSlice.reducer;
