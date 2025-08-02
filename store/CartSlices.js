import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    cartstore: [], 
  },
  reducers: {
    addToCart: (state, action) => {
      console.log('Action Payload:', action.payload); 
      const productInCart = state.cartstore.find(
        (item) => item.pro_name === action.payload.pro_name
      );
      if (productInCart) {
        console.log('Product found in cart. Increasing quantity.');
        productInCart.quantity += 1;
      } else {
        console.log('Product not found. Adding to cart.');
        state.cartstore.push({ ...action.payload, quantity: 1 });
      }
      console.log('Cart after addition:', state.cartstore); 
    },
    
    removeFromCartByProduct: (state, action) => {
      state.cartstore = state.cartstore.filter(
        (item) => item.pro_name !== action.payload.pro_name
      );
      console.log('Cart after removal:', state.cartstore); 
    },

    removeOneQuantity: (state, action) => {
      const product = state.cartstore.find(
        (item) => item.pro_name === action.payload.pro_name
      );
      if (product) {
        if (product.quantity > 1) {
          product.quantity -= 1;
        } else {
          state.cartstore = state.cartstore.filter(
            (item) => item.pro_name !== action.payload.pro_name
          );
        }
        console.log('Cart after decreasing quantity:', state.cartstore); 
      }
    },

    addQuantity: (state, action) => {
      const product = state.cartstore.find(
        (item) => item.pro_name === action.payload.pro_name
      );
      if (product) {
        product.quantity += 1;
        console.log('Cart after increasing quantity:', state.cartstore); 
      }
    },

    clearCart: (state) => {
      state.cartstore = [];
      console.log('Cart cleared:', state.cartstore); 
    },
  },
});

export const {
  addToCart,
  removeFromCartByProduct,
  removeOneQuantity,
  addQuantity,
  clearCart
} = cartSlice.actions;

export default cartSlice.reducer;
