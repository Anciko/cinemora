import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  count: 0,
};

const counterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    increase: (state, action) => {
      console.log(action)
      state.count += action.payload;
    },
    decrease: (state, action) => {
      console.log(action)
      if (state.count === 0) return;
      state.count -= 1;
    },
    reset: (state, action) => {
      console.log(action)
      state.count = 0;
    },
  },
});


export const { increase, decrease, reset } = counterSlice.actions;
export default counterSlice.reducer;
