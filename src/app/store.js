import { configureStore } from '@reduxjs/toolkit';
import counterReducer from '../features/counter/counterSlice';
import counterReducer1 from '../features/counter/counterSlice1';
import formReducer from '../features/counter/formSlice';
export const store = configureStore({
  reducer: {
    counter: counterReducer,
    counter1: counterReducer1 ,
    formData: formReducer, 
  }
});
