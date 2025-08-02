// import { createSlice } from '@reduxjs/toolkit';

// const productSlice = createSlice({
//   name: 'products',
//   initialState: {
//     productstore: [
//       pro_image
//   pro_name
//   pro_price
//   pro_location


//     ],    
//   },
//   reducers: {
//     addProduct: (state, action) => {
//       state.productstore.push(action.payload);
//     },
//     removeProduct: (state, action) => {

//       state.productstore = state.productstore.filter(
//         (product) => product.pro_name !== action.payload.pro_name
//       );
//     },
//   },
// });

// export const { addProduct, removeProduct } = productSlice.actions;
// export default productSlice.reducer;



import { createSlice } from '@reduxjs/toolkit';

const productSlice = createSlice({
  name: 'products',
  initialState: {
    productstore: [
      {
        pro_picture: 'shoe.jpg', // replace with actual image path or URL
        pro_name: 'Product 1',
        pro_price: 29.99,
        pro_location: 'Location 1',
      },
      {
        pro_picture: 'shoe1.jpg', // replace with actual image path or URL
        pro_name: 'Product 2',
        pro_price: 39.99,
        pro_location: 'Location 2',
      },
      // Add more products as needed
    ],
  },
  reducers: {
    addProduct: (state, action) => {
      state.productstore.push(action.payload);
    },
    removeProduct: (state, action) => {
      state.productstore = state.productstore.filter(
        (product) => product.pro_name !== action.payload.pro_name
      );
    },
  },
});

export const { addProduct, removeProduct } = productSlice.actions;
export default productSlice.reducer;
