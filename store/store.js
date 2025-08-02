// src/store.js
import { configureStore } from '@reduxjs/toolkit';
import productSlice from './productSlice';
import CartSlices from './CartSlices'; 



const store = configureStore({
  reducer: {
    products: productSlice,
    cart: CartSlices, 
  },
});

export default store;
