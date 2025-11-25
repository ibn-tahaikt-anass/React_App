import { createSlice } from '@reduxjs/toolkit';

const formSlice = createSlice({
  name: 'formData',
  initialState: {
    name: "",
    age: 0,
    city: ""
  },
  reducers: {
    setName: (state, action) => {
      state.name = action.payload;
    },
    setAge: (state, action) => {
      state.age = action.payload;
    },
    setCity: (state, action) => {
      state.city = action.payload;
    }
  }
});

export const { setName, setAge, setCity } = formSlice.actions;
export default formSlice.reducer;
