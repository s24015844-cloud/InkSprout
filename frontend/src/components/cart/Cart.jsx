import {Fragment} from "react";
import {useDispatch, useSelector} from "react-redux";
import {Link, useNavigate} from "react-router-dom";
import {decreaseCartItemQty, increaseCartItemQty, removeCartItem} from "../../slices/cartSlice";
import DeleteIcon from '@mui/icons-material/Delete';
import {ShoppingCart} from "@mui/icons-material";

export default function Cart() {

    const {items} = useSelector(state => state.cartState)
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const checkoutHandler = () => {
        navigate('/login?redirect=shipping')
    }

    return (
        <Fragment>
            <div
                className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-6 lg:p-8 selection:bg-indigo-500 selection:text-white">
                <div className="max-w-7xl mx-auto">
                    {items.length === 0 ? (
                        <div
                            className="min-h-[60vh] flex flex-col items-center justify-center text-center bg-slate-900/60 border border-slate-800 rounded-2xl p-8 backdrop-blur-md shadow-2xl">
                            <div
                                className="w-20 h-20 bg-slate-800/80 rounded-full flex items-center justify-center mb-4 text-slate-400">
                                <span className="text-3xl" aria-hidden="true">
                                    <ShoppingCart sx={{fontSize: 45}}/>
                                </span>
                            </div>
                            <h2 className="text-2xl sm:text-3xl font-bold text-slate-300/90 mb-2">
                                Your Cart is <span className="text-indigo-400">Empty</span>
                            </h2>
                            <p className="text-slate-400 text-sm max-w-md mb-6">
                                Looks like you haven't added anything to your cart yet. Explore our books and
                                discover great deals!
                            </p>
                            <Link
                                to={"/"}
                                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white font-medium text-sm rounded-lg shadow-lg shadow-indigo-600/20 transition-all duration-200"
                            >
                                Continue Shopping
                            </Link>
                        </div>
                    ) : (
                        <Fragment>
                            <div className="mb-6">
                                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-indigo-400">
                                    Your Cart: <span
                                    className="text-slate-300">{items.length} {items.length === 1 ? 'item' : 'items'}</span>
                                </h2>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                                {/* Cart Items List */}
                                <div className="lg:col-span-8 space-y-4">
                                    {items.map((item) => (
                                        <div
                                            key={item.book}
                                            className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 sm:p-5 backdrop-blur-md shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4 transition-all hover:border-slate-700/80"
                                        >
                                            {/* Book Image & Title */}
                                            <div className="flex items-center gap-4 w-full sm:w-auto">
                                                <div
                                                    className="w-20 h-20 bg-slate-950/80 rounded-lg overflow-hidden border border-slate-800 flex-shrink-0 flex items-center justify-center">
                                                    <img
                                                        src={item.image}
                                                        alt={item.name}
                                                        className="w-full h-full object-cover"
                                                    />
                                                </div>

                                                <div className="flex-1 min-w-0">
                                                    <Link
                                                        to={`/book/${item.book}`}
                                                        className="text-base font-semibold text-slate-400 hover:text-indigo-400 transition-colors line-clamp-2"
                                                    >
                                                        {item.name}
                                                    </Link>
                                                    <p className="text-sm font-bold text-indigo-400 mt-1 sm:hidden">
                                                        ${item.price}
                                                    </p>
                                                </div>
                                            </div>

                                            {/* Price, Quantity Controls & Remove Action */}
                                            <div
                                                className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto border-t sm:border-t-0 border-slate-800/80 pt-3 sm:pt-0">
                                                {/* Price (Desktop) */}
                                                <p className="text-lg font-extrabold text-indigo-400 hidden sm:block">
                                                    ${item.price}
                                                </p>

                                                {/* Quantity Controller */}
                                                <div
                                                    className="inline-flex items-center border border-slate-700/80 rounded-lg bg-slate-950/80 overflow-hidden">
                                                    <button
                                                        type="button"
                                                        onClick={() => dispatch(decreaseCartItemQty(item.book))}
                                                        className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 active:bg-slate-600 text-slate-200 font-bold text-sm transition-colors"
                                                    >
                                                        -
                                                    </button>
                                                    <input
                                                        type="number"
                                                        className="w-10 text-center bg-transparent text-slate-300 font-semibold text-sm focus:outline-none border-none p-0 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                                                        value={item.quantity}
                                                        readOnly
                                                    />
                                                    <button
                                                        type="button"
                                                        onClick={() => dispatch(increaseCartItemQty(item.book))}
                                                        className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 active:bg-slate-600 text-slate-200 font-bold text-sm transition-colors"
                                                    >
                                                        +
                                                    </button>
                                                </div>

                                                {/* Delete Button */}
                                                <button
                                                    type="button"
                                                    onClick={() => dispatch(removeCartItem(item.book))}
                                                    className="p-2 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors"
                                                    aria-label="Remove item"
                                                >
                                                    <DeleteIcon/>
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Order Summary Card */}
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
                                                <span className="font-semibold text-slate-400">
                                                {items.reduce((acc, item) => acc + item.quantity, 0)} Units
                                            </span>
                                            </div>

                                            <div className="flex justify-between text-slate-300">
                                                <span>Est. Total</span>
                                                <span className="text-xl font-extrabold text-indigo-400">
                                                ${items.reduce((acc, item) => acc + item.quantity * item.price, 0).toFixed(2)}
                                            </span>
                                            </div>
                                        </div>

                                        <div className="h-px bg-slate-800 w-full my-5"/>

                                        <button
                                            id="checkout_btn"
                                            onClick={checkoutHandler}
                                            className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white font-medium text-sm rounded-lg shadow-lg shadow-indigo-600/20 transition-all duration-200"
                                        >
                                            Proceed to Checkout
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </Fragment>
                    )}
                </div>
            </div>
        </Fragment>
    )

}