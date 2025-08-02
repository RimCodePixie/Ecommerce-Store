"use client";
import store from '@/store/store';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { addQuantity, removeFromCartByProduct, removeOneQuantity } from '@/store/CartSlices';

export default function Cart() {
  return (
    <Provider store={store}>
      <Cart1 />
    </Provider>
  );
}

function Cart1() {
  const dispatch = useDispatch();


  const cartItems = useSelector((store) => store.cart.cartstore);


  const totalPrice = cartItems.reduce((total, item) => total + (item.pro_price * item.quantity), 0);

  const handleIncrease = (item) => {
    dispatch(addQuantity(item));
  };

  const handleDelete = (item) => {
    dispatch(removeFromCartByProduct(item));
  };

  const handleDecrease = (item) => {
    if (item.quantity > 1) {
      dispatch(removeOneQuantity(item));
    }
  };

  const handlePlaceOrder = () => {
    alert("Order placed successfully!");
  };

  return (
    <div className="container my-4">
      <h2>Your Shopping Cart</h2>
      {cartItems.length > 0 ? (
        <div>
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Image</th>
                <th scope="col">Product Name</th>
                <th scope="col">Price</th>
                <th scope="col">Quantity</th>
                <th scope="col">Total</th>
              </tr>
            </thead>
            <tbody>
              {cartItems.map((item, index) => {
                let pro_picture;


                console.log("pro_picture:", item.pro_picture);

                // if (Array.isArray(item.pro_picture) && item.pro_picture.length > 0) {
                  if (typeof item.pro_picture === 'string') {
                    pro_picture = item.pro_picture;
                  } else if (item.pro_picture instanceof File) {
                    pro_picture = URL.createObjectURL(item.pro_picture);
                  }
                // }

                return (
                  <tr key={index}>
                    <td>
  {pro_picture ? (
    <img
      src={pro_picture}
      alt="Product"
      style={{ height: "80px", objectFit: "cover" }}
      onError={(e) => {
        e.target.onerror = null; // Prevent looping
        e.target.src = 'path/to/default-image.jpg'; // Fallback image
      }}
    />
  ) : (
    <div
      style={{
        height: "80px",
        width: "80px",
        backgroundColor: "#f0f0f0",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      No Image
    </div>
  )}
</td>


                    <td>{item.pro_name}</td>
                    <td>${item.pro_price}</td>
                    <td>
                      <button className="btn btn-secondary" onClick={() => handleDecrease(item)}>-</button>
                      <span className="mx-2">{item.quantity}</span>
                      <button className="btn btn-secondary" onClick={() => handleIncrease(item)}>+</button>
                    </td>
                    <td>${item.pro_price * item.quantity}</td>
                    <td>
                      <button className="btn btn-warning" onClick={() => handleDelete(item)}>Delete</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <h3>Total Price: ${totalPrice}</h3>
          <button className="btn bg-dark text-white" onClick={handlePlaceOrder}>Place Order</button>
        </div>
      ) : (
        <h4>Your cart is Empty</h4>
      )}
    </div>
  );
}
