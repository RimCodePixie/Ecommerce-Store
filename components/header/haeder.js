"use client";
import { Provider, useSelector } from "react-redux";
import Link from "next/link";
import store from "@/store/store";

export default function Header() {
    return <Provider store={store}>
        <MyHeader></MyHeader>
    </Provider>
}
    function MyHeader(){
    // Get cart items from the Redux store
    const cartItems = useSelector((store) => store.cart.cartstore);
    
    // Calculate total cart quantity
    const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

    return (
        <nav className="navbar navbar-expand-lg bg-dark">
            <div className="container-fluid">
                <Link className="navbar-brand text-light" aria-disabled="true" href="/">
                    Ecommerce-Store
                </Link>
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                    aria-controls="navbarNav"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon" />
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav">
                        <li className="nav-item">
                            <Link className="nav-link active text-light" aria-current="page" href="/home">
                                Home
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link text-light" href="/product">
                                Product
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link text-light" href="/cart">
                                Cart ({cartCount})
                            </Link>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link disabled text-light" aria-disabled="true">
                                Disabled
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}
