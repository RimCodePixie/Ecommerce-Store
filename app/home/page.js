// "use client";
// import "./Home.css";
// import store from "@/store/store";
// import { Provider, useDispatch, useSelector } from "react-redux";
// import { addToCart, removeFromCartByProduct } from "@/store/CartSlices";
// import { removeProduct } from "@/store/productSlice"; 
// import { ToastContainer, toast } from 'react-toastify'; 
// import 'react-toastify/dist/ReactToastify.css';

// export default function Home() {
//     return (
//         <Provider store={store}>
//             <MyHome />
//         </Provider>
//     );
// }

// function MyHome() {
//     const dispatch = useDispatch();
//     const myData = useSelector((store) => store.products.productstore);

//     const handleAddToCart = (product) => {
//         dispatch(addToCart(product));
//         toast.success(`${product.pro_name} has been added to the cart!`, {
//             position: "top-right",
//             autoClose: 3000,
//         });
//     };

//     const handleDeleteProduct = (product) => {
//         dispatch(removeProduct(product));
//         dispatch(removeFromCartByProduct(product));
//     };

//     const getImageUrl = (picture) => {
//         if (picture && picture.length > 0) {
//             if (picture[0] instanceof File) {
//                 return URL.createObjectURL(picture[0]);
//             } else if (typeof picture[0] === 'string') {
//                 return picture[0];
//             }
//         }
//         return ''; 
//     };

//     return (
//         <div>
//             <ToastContainer />
//             <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
//                 <div className="container">
//                     <a className="navbar-brand" href="#home"></a>
//                     <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
//                         <span className="navbar-toggler-icon"></span>
//                     </button>
//                     <div className="collapse navbar-collapse" id="navbarNav">
//                         <span className="navbar-text ms-auto" style={{ color: 'white' }}>
//                             Welcome to your one-stop shop for all types of shoes! Whether you’re looking for stylish sneakers, elegant dress shoes, comfy sandals, or rugged boots, we’ve got you covered. Our selection features the latest trends, classic styles, and everything in between. Plus, we offer a variety of sizes and widths to ensure the perfect fit. What type of shoes are you on the hunt for today?
//                         </span>
//                     </div>
//                 </div>
//             </nav>
//             <div className="bg-image img-fluid"></div>
//             <div className="container my-4">
//                 <div className="row">
//                     {myData.length > 0 ? (
//                         myData.map((data, index) => {
//                             // const imageUrl = getImageUrl(data.pro_picture);
//                             return (
//                                 <div className="col-xs-12 col-sm-6 col-md-4 col-lg-3 mb-4 z-index-1" key={index}>
//                                     <div className="card" style={{ border: 'none', borderRadius: '10px', backgroundColor: 'rgba(255, 255, 255, 0.8)' }}>
//                                         <img src={"pro_picture"} className="card-img-top" alt={data.pro_name} style={{ height: "200px", borderRadius: '10px 10px 0 0' }} />
//                                         <div className="card-body">
//                                             <h5 className="card-title">{data.pro_name}</h5>
//                                             <p className="card-text">{`Price: $${data.pro_price}`}</p>
//                                             <p className="card-text">{`Location: ${data.pro_location}`}</p>
//                                             <button className="btn btn-warning" onClick={() => handleAddToCart(data)}>
//                                                 Add to Cart
//                                             </button>
//                                             <button className="btn btn-dark mt-2" onClick={() => handleDeleteProduct(data)}>
//                                                 Delete Product
//                                             </button>
//                                         </div>
//                                     </div>
//                                 </div>
//                             );
//                         })
//                     ) : (
//                         <div className="col">
//                             <h3 className="text-white text-center">No products added yet. Please add a product to see it here.</h3>
//                         </div>
//                     )}
//                 </div>
//             </div>
//         </div>
//     );
// }


"use client";
import "./Home.css";
import store from "@/store/store";
import { Provider, useDispatch, useSelector } from "react-redux";
import { addToCart, removeFromCartByProduct } from "@/store/CartSlices";
import { removeProduct } from "@/store/productSlice";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function Home() {
    return (
        <Provider store={store}>
            <MyHome />
        </Provider>
    );
}

function MyHome() {
    const dispatch = useDispatch();
    const myData = useSelector((store) => store.products.productstore);

    const handleAddToCart = (product) => {
        dispatch(addToCart(product));
        toast.success(`${product.pro_name} has been added to the cart!`, {
            position: "top-right",
            autoClose: 3000,
        });
    };

    const handleDeleteProduct = (product) => {
        dispatch(removeProduct(product));
        dispatch(removeFromCartByProduct(product));
    };

    const getImageUrl = (picture) => {
        if (picture && picture.length > 0) {
            if (picture[0] instanceof File) {
                return URL.createObjectURL(picture[0]);
            } else if (typeof picture[0] === 'string') {
                return picture[0];
            }
        }
        return '';
    };

    return (
        <div>
            <ToastContainer />
            <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
                <div className="container">
                    <a className="navbar-brand" href="#home"></a>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarNav">
                        <span className="navbar-text ms-auto" style={{ color: 'white' }}>
                            Welcome to your one-stop shop for all types of shoes! Whether you’re looking for stylish sneakers, elegant dress shoes, comfy sandals, or rugged boots, we’ve got you covered. Our selection features the latest trends, classic styles, and everything in between. Plus, we offer a variety of sizes and widths to ensure the perfect fit. What type of shoes are you on the hunt for today?
                        </span>
                    </div>
                </div>
            </nav>
            <div className="bg-image img-fluid"></div>
            <div className="container my-4">
                <div className="row">
                    {myData.length > 0 ? (
                        myData.map((data) => {
                            let imageUrl = null;
                            // if (data.pro_picture && data.pro_picture.length > 0 && data.pro_picture[0] instanceof File) {

                            imageUrl = typeof data.pro_picture == "string" ? data.pro_picture : URL.createObjectURL(data.pro_picture);
                            return (
                                <div className="col-xs-12 col-sm-6 col-md-4 col-lg-3 mb-4 z-index-1" key={data.id}> {/* Assuming data.id is a unique identifier */}
                                    <div className="card" style={{ border: 'none', borderRadius: '10px', backgroundColor: 'rgba(255, 255, 255, 0.8)' }}>
                                        <img src={imageUrl} className="card-img-top" alt={`Image of ${data.pro_name}`} style={{ height: "300px", borderRadius: '10px 10px 0 0' }} />
                                        <div className="card-body">
                                            <h5 className="card-title">{data.pro_name}</h5>
                                            <p className="card-text">{`Price: $${data.pro_price}`}</p>
                                            <p className="card-text">{`Location: ${data.pro_location}`}</p>
                                            <button className="btn btn-warning align-bottom" onClick={() => handleAddToCart(data)}>
                                                Add to Cart
                                            </button>
                                            <button className="btn btn-dark mt-2 align-bottom" onClick={() => handleDeleteProduct(data)}>
                                                Delete Product
                                            </button>

                                        </div>
                                    </div>
                                </div>
                            );
                        })
                    ) : (
                        <div className="col">
                            <h3 className="text-white text-center">No products added yet. Please add a product to see it here.</h3>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
