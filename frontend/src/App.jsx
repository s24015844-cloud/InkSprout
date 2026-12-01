import {useEffect, useMemo, useState} from 'react'
import {ToastContainer} from 'react-toastify'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Home from "./components/Home";
import BookSearch from "./components/book/BookSearch.jsx";
import BookDetail from "./components/book/BookDetail.jsx";
import Login from "./components/user/Login";
import Register from "./components/user/Register";
import ProtectedRoute from "./components/route/ProtectedRoute";
import UpdateProfile from "./components/user/UpdateProfile";
import ReviewList from "./components/admin/ReviewList";
import UpdatePassword from "./components/user/UpdatePassword";
import ForgotPassword from "./components/user/ForgotPassword";
import ResetPassword from "./components/user/ResetPassword";
import Shipping from "./components/cart/Shipping";
import Cart from "./components/cart/Cart";
import ConfirmOrder from "./components/cart/ConfirmOrder";
import UserOrders from "./components/order/UserOrders";
import OrderDetail from "./components/order/OrderDetail";
import Payment from "./components/cart/Payment";
import OrderSuccess from "./components/cart/OrderSuccess";
import BookList from "./components/admin/BookList.jsx";
import OrderList from "./components/admin/OrderList";
import UpdateOrder from "./components/admin/UpdateOrder";
import UserList from "./components/admin/UserList";
import UpdateUser from "./components/admin/UpdateUser";
import Profile from "./components/user/Profile";
import Footer from "./components/layouts/Footer";
import Header from "./components/layouts/Header";
import {useSelector} from "react-redux";
import {HelmetProvider} from "react-helmet-async";
import axios from "axios";
import {loadUser} from "./actions/userActions";
import {loadStripe} from '@stripe/stripe-js';
import store from "./store.js";
import {Elements} from "@stripe/react-stripe-js";
import Dashboard from "./components/admin/Dashboard";
import ScrollToTop from "./components/admin/ScrollToTop.jsx";
import PageNotFound from "./components/layouts/PageNotFound.jsx";
import Wishlist from "./components/layouts/Wishlist.jsx";
import BookForm from "./components/admin/BookForm.jsx";


function App() {

    const {isAuthenticated} = useSelector(state => state.authState)
    const [stripeApiKey, setStripeApiKey] = useState("");


    useEffect(() => {
        store.dispatch(loadUser);

        async function getStripeApiKey() {
            try {
                const {data} = await axios.get("/api/v1/stripeapi");
                setStripeApiKey(data.stripeApiKey);
            } catch (error) {
                console.error(error);
            }
        }

        if (isAuthenticated) {
            getStripeApiKey();
        }
    }, [isAuthenticated]);

    const stripePromise = useMemo(
        () => (stripeApiKey ? loadStripe(stripeApiKey) : null),
        [stripeApiKey]
    );


    return (
        <>
            <BrowserRouter>
                <HelmetProvider>
                    <Header/>
                    <ScrollToTop/>
                    <ToastContainer theme="dark"/>
                    <Routes>
                        <Route path="/" element={<Home/>}/>
                        <Route path="/search/:keyword" element={<BookSearch/>}/>
                        <Route path="/book/:id" element={<BookDetail/>}/>
                        <Route path="/login" element={<Login/>}/>
                        <Route path="/register" element={<Register/>}/>
                        <Route path="/password/forgot" element={<ForgotPassword/>}/>
                        <Route path="/password/reset/:token" element={<ResetPassword/>}/>
                        <Route path="/cart" element={<Cart/>}/>
                        <Route path="/wishlist" element={<Wishlist/>}/>

                        {/*------------------------Protected Routs ------------------------*/}
                        <Route path="/myprofile" element={<ProtectedRoute><Profile/></ProtectedRoute>}/>
                        <Route path="/myprofile/update" element={<ProtectedRoute><UpdateProfile/></ProtectedRoute>}/>
                        <Route path="/myprofile/update/password"
                               element={<ProtectedRoute><UpdatePassword/></ProtectedRoute>}/>
                        <Route path="/shipping" element={<ProtectedRoute><Shipping/></ProtectedRoute>}/>
                        <Route path="/order/confirm"
                               element={<ProtectedRoute><ConfirmOrder/></ProtectedRoute>}/>
                        <Route path="/order/success"
                               element={<ProtectedRoute><OrderSuccess/></ProtectedRoute>}/>
                        <Route path="/order/:id" element={<ProtectedRoute><OrderDetail/></ProtectedRoute>}/>
                        {stripeApiKey && <Route path="/payment" element={<ProtectedRoute><Elements
                            stripe={stripePromise}><Payment/></Elements></ProtectedRoute>}/>}
                        <Route path="/orders" element={<ProtectedRoute><UserOrders/></ProtectedRoute>}/>

                        {/* ------------------------ Admin Routs ------------------------ */}
                        <Route path="/admin/dashboard"
                               element={<ProtectedRoute isAdmin={true}> <Dashboard/></ProtectedRoute>}/>
                        <Route path="/admin/books"
                               element={<ProtectedRoute isAdmin={true}> <BookList/></ProtectedRoute>}/>
                        <Route path="/admin/book/create"
                               element={<ProtectedRoute isAdmin={true}><BookForm key="create"/></ProtectedRoute>}/>
                        <Route path="/admin/book/:id"
                               element={<ProtectedRoute isAdmin={true}><BookForm key="edit"/></ProtectedRoute>}/>

                        <Route path="/admin/orders"
                               element={<ProtectedRoute isAdmin={true}> <OrderList/></ProtectedRoute>}/>
                        <Route path="/admin/order/:id"
                               element={<ProtectedRoute isAdmin={true}> <UpdateOrder/></ProtectedRoute>}/>
                        <Route path="/admin/users"
                               element={<ProtectedRoute isAdmin={true}> <UserList/></ProtectedRoute>}/>
                        <Route path="/admin/user/:id"
                               element={<ProtectedRoute isAdmin={true}> <UpdateUser/></ProtectedRoute>}/>
                        <Route path="/admin/reviews"
                               element={<ProtectedRoute isAdmin={true}> <ReviewList/></ProtectedRoute>}/>


                        {/* ------------------------ Other Routs ------------------------ */}
                        <Route path="/*"
                               element={<PageNotFound/>}/>
                    </Routes>
                    <Footer/>
                </HelmetProvider>
            </BrowserRouter>
        </>
    );
}

export default App
