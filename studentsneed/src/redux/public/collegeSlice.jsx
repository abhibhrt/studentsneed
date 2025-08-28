import { createSlice } from "@reduxjs/toolkit";

export const collegeSlice = createSlice({
  name: "colleges",
  initialState: {
    items: [],
  },
  reducers: {
    addCollege: (state, action) => {
      // Agar already exist karta hai to replace karo, warna push
      const index = state.items.findIndex(
        (college) => college._id === action.payload._id
      );
      if (index !== -1) {
        state.items[index] = action.payload; // update existing
      } else {
        state.items.push(action.payload); // add new
      }
    },
    removeCollege: (state, action) => {
      state.items = state.items.filter(
        (college) => college._id !== action.payload // payload me direct _id bhejna hoga
      );
    },
    setColleges: (state, action) => {
      // pura list replace karne ke liye (API call ke baad)
      state.items = action.payload;
    },
  },
});

export const { addCollege, removeCollege, setColleges } = collegeSlice.actions;

export default collegeSlice.reducer;
