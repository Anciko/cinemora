import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  quantity: 99
}

const productSlice = createSlice({
  name: 'product',
  initialState
})


export default productSlice.reducer;
