import {Fragment, useEffect} from "react";
import MetaData from "../layouts/MetaData";
import {validateShipping} from "./Shipping";
import {useSelector} from "react-redux";
import {Link, useNavigate} from "react-router-dom";
import CheckoutStep from "./CheckoutStep";

export default function ConfirmOrder() {

    const {shippingInfo = {}, items: cartItems = []} = useSelector(state => state.cartState) || {};
    const {user = {}} = useSelector(state => state.authState) || {};

    const itemsPrice = cartItems.reduce((acc, item) => (acc + item.price * item.quantity), 0)
    const shippingPrice = itemsPrice > 200 ? 0 : 5;
    let taxPrice = 0.05 * itemsPrice;
    let discountPrice = 0;
    if (cartItems.length >= 3) {
        discountPrice = itemsPrice / 100 * 20;
    }
    let totalPrice = Number(shippingPrice + itemsPrice + taxPrice - discountPrice).toFixed(2);

    const navigate = useNavigate();
    useEffect(() => {
        validateShipping(shippingInfo, navigate);
    }, []);

    const processPayment = () => {
        const data = {
            itemsPrice,
            shippingPrice,
            taxPrice,
            totalPrice,
        }
        sessionStorage.setItem('orderInfo', JSON.stringify(data))
        navigate('/payment')
    }

    return (
        <Fragment>
            <MetaData title={'Confirm Order'}/>
            <div
                className="min-h-screen text-slate-100 flex flex-col items-center py-8 px-4 sm:px-6 lg:px-8 selection:bg-indigo-500 selection:text-white">

                {/* Checkout Steps Tracker */}
                <div className="w-full max-w-4xl mb-10">
                    <CheckoutStep shipping confirmOrder/>
                </div>

                {/* Main Content Layout */}
                <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

                    {/* Left Section: Shipping & Cart Details */}
                    <div className="lg:col-span-8 space-y-6">

                        {/* Shipping Info Card */}
                        <div
                            className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 backdrop-blur-md shadow-xl">
                            <h4 className="text-xl font-bold text-indigo-400 mb-4 border-b border-slate-800 pb-3">
                                Shipping Details
                            </h4>
                            <div className="space-y-2.5 text-sm">
                                <p className="text-slate-300">
                                    <span
                                        className="font-semibold text-slate-400 min-w-[80px] inline-block">Name:</span>
                                    <span className="text-slate-300 font-medium">{user.name}</span>
                                </p>
                                <p className="text-slate-300">
                                    <span
                                        className="font-semibold text-slate-400 min-w-[80px] inline-block">Phone:</span>
                                    <span className="text-slate-300 font-medium">{shippingInfo.phoneNo}</span>
                                </p>
                                <p className="text-slate-300 leading-relaxed">
                                    <span
                                        className="font-semibold text-slate-400 min-w-[80px] inline-block">Address:</span>
                                    <span className="text-slate-300 font-medium">
                                        {shippingInfo.address}, {shippingInfo.city} {shippingInfo.postalCode}, {shippingInfo.state}, {shippingInfo.country}
                                    </span>
                                </p>
                            </div>
                        </div>

                        {/* Cart Items List */}
                        <div
                            className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 backdrop-blur-md shadow-xl">
                            <h4 className="text-xl font-bold text-indigo-400 mb-4 border-b border-slate-800 pb-3">
                                Order Items ({cartItems.length})
                            </h4>
                            <div className="divide-y divide-slate-800/80">
                                {cartItems.map((item) => (
                                    <div key={item.book}
                                         className="py-4 first:pt-0 last:pb-0 flex items-center justify-between gap-4">
                                        <div className="flex items-center gap-4">
                                            <div
                                                className="w-16 h-16 bg-slate-950/80 rounded-lg overflow-hidden border border-slate-800 shrink-0 flex items-center justify-center">
                                                <img
                                                    src={item.image}
                                                    alt={item.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                            <div>
                                                <Link
                                                    to={`/book/${item.book}`}
                                                    className="text-sm font-semibold text-slate-400 hover:text-indigo-400 transition-colors line-clamp-1"
                                                >
                                                    {item.name}
                                                </Link>
                                                <p className="text-xs text-slate-400 mt-1">
                                                    Qty: <span
                                                    className="font-semibold text-slate-300">{item.quantity}</span>
                                                </p>
                                            </div>
                                        </div>

                                        <div className="text-right">
                                            <p className="text-sm font-bold text-indigo-400">
                                                ${(item.quantity * item.price).toFixed(2)}
                                            </p>
                                            <p className="text-xs text-slate-500">
                                                ({item.quantity} x ${item.price})
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Section: Order Summary Card */}
                    <div className="lg:col-span-4">
                        <div
                            className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 backdrop-blur-md shadow-2xl sticky top-24">
                            <h4 className="text-xl font-bold text-indigo-400 mb-4">
                                Order Summary
                            </h4>

                            <div className="h-px bg-slate-800 w-full mb-4"/>

                            <div className="space-y-3 text-sm">
                                <div className="flex justify-between text-slate-300">
                                    <span>Subtotal</span>
                                    <span className="font-semibold ">${itemsPrice.toFixed(2)}</span>
                                </div>

                                <div className="flex justify-between text-slate-300">
                                    <span>Shipping</span>
                                    <span className="font-semibold">
                                        {shippingPrice === 0 ? (
                                            <span className="text-emerald-400">Free</span>
                                        ) : (
                                            `$${shippingPrice}`
                                        )}
                                    </span>
                                </div>

                                <div className="flex justify-between text-slate-300">
                                    <span>Est. Tax (5%)</span>
                                    <span className="font-semibold">${Number(taxPrice).toFixed(2)}</span>
                                </div>

                                {discountPrice > 0 && <div className="flex justify-between text-indigo-400">
                                    <span>Offer Applied (20%)</span>
                                    <span className="font-semibold">-${Number(discountPrice).toFixed(2)}</span>
                                </div>}
                            </div>

                            <div className="h-px bg-slate-800 w-full my-5"/>

                            <div className="flex justify-between items-baseline mb-6">
                                <span className="text-base font-bold text-slate-300">Total</span>
                                <span className="text-2xl font-extrabold text-indigo-400">${totalPrice}</span>
                            </div>

                            <button
                                onClick={processPayment}
                                id="checkout_btn"
                                className="w-full py-3.5 px-4 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white font-medium text-sm rounded-lg shadow-lg shadow-indigo-600/20 transition-all duration-200 uppercase tracking-wide"
                            >
                                Proceed to Payment
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </Fragment>
    )


}
