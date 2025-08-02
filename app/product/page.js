"use client";

import store from '@/store/store';
import { useForm } from 'react-hook-form';
import { addProduct } from '@/store/productSlice';
import { Provider, useDispatch } from 'react-redux';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function Product() {
  return (
    <Provider store={store}>
      <Aproduct />
      <ToastContainer />
    </Provider>
  );
}

function Aproduct() {
  const dispatch = useDispatch();
  const { register, handleSubmit, formState: { errors }, setValue } = useForm();

  const addProducts = (data) => {
    const productData = {
      ...data,
      pro_picture: data.pro_picture[0], // Use the first file from the FileList
    };
    dispatch(addProduct(productData));
    toast.success('Product added successfully!', {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });

  
  };

  return (
    <section className="vh-100" style={{ backgroundColor: "#f1f3f5" }}>
      <div className="container h-100 d-flex align-items-center justify-content-center">
        <div className="col-lg-6 col-md-8">
          <div className="card shadow-sm border-0" style={{ borderRadius: '20px' }}>
            <div className="card-body p-5">
              <h3 className="text-center fw-bold mb-4 text-black">Add New Product</h3>
              <form onSubmit={handleSubmit(addProducts)}>
                {/* Product Name */}
                <div className="mb-3">
                  <label htmlFor="productName" className="form-label">Product Name</label>
                  <input
                    {...register('pro_name', { required: 'Product name is required' })}
                    type="text"
                    id="productName"
                    className={`form-control ${errors.pro_name ? 'is-invalid' : ''}`}
                    placeholder="Enter product name"
                  />
                  {errors.pro_name && <div className="invalid-feedback">{errors.pro_name.message}</div>}
                </div>

                {/* Product Price */}
                <div className="mb-3">
                  <label htmlFor="productPrice" className="form-label">Product Price</label>
                  <input
                    {...register('pro_price', { required: 'Product price is required', valueAsNumber: true, min: { value: 0, message: "Price must be positive" } })}
                    type="number"
                    id="productPrice"
                    className={`form-control ${errors.pro_price ? 'is-invalid' : ''}`}
                    placeholder="Enter product price"
                  />
                  {errors.pro_price && <div className="invalid-feedback">{errors.pro_price.message}</div>}
                </div>

                {/* Location */}
                <div className="mb-3">
                  <label htmlFor="productLocation" className="form-label">Location</label>
                  <input
                    {...register('pro_location', { required: 'Location is required' })}
                    type="text"
                    id="productLocation"
                    className={`form-control ${errors.pro_location ? 'is-invalid' : ''}`}
                    placeholder="Enter product location"
                  />
                  {errors.pro_location && <div className="invalid-feedback">{errors.pro_location.message}</div>}
                </div>

                {/* Product Image */}
                <div className="mb-4">
                  <label htmlFor="productImage" className="form-label">Upload Product Image</label>
                  <input
                    {...register('pro_picture', { required: 'Please upload a file' })}
                    type="file"
                    id="productImage"
                    className={`form-control ${errors.pro_picture ? 'is-invalid' : ''}`}
                  />
                  {errors.pro_picture && <div className="invalid-feedback">{errors.pro_picture.message}</div>}
                </div>

                {/* Submit Button */}
                <div className="d-grid">
                  <button type="submit" className="btn bg-dark text-white btn-lg">Add Product</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
