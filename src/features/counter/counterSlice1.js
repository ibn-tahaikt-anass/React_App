import { createSlice } from '@reduxjs/toolkit';

 const counterSlice1 = createSlice({
  name: 'counter1',
  initialState: {
    value: 0
  },
  reducers: {
    increment: (state) => {
      state.value += 1;
    },
    decrement: (state) => {
      state.value -= 1;
    },
    reset:(state) => {
        state.value = 0 ;
    },
    incrementByAmount: (state, action) => {
      state.value += action.payload;
    }
  }
});

export const { increment, decrement, reset , incrementByAmount } = counterSlice1.actions;
export default counterSlice1.reducer ;