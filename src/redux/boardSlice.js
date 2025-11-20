import { createSlice } from "@reduxjs/toolkit";

const boardSlice = createSlice({
  name: "board",
  initialState: {
    images: []
  },

  reducers: {
    addImage: (state, action) => {
      const exists = state.images.some(img => img.id === action.payload.id);
      if (!exists) {
        state.images.push(action.payload);
      }
    },

    removeImage: (state, action) => {
      state.images = state.images.filter(img => img.id !== action.payload);
    }
  }
});

export const { addImage, removeImage } = boardSlice.actions;
export default boardSlice.reducer;
