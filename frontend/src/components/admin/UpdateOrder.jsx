import {Fragment} from "react/jsx-runtime";
import Sidebar from "./Sidebar";
import {useEffect, useState} from "react";
import {useDispatch, useSelector} from "react-redux";
import {Link, useParams} from "react-router-dom";
import {toast} from "react-toastify";
import {orderDetail as orderDetailAction, updateOrder} from "../../actions/orderActions";
import {clearOrderUpdated} from "../../slices/orderSlice";
import {clearError} from "../../slices/orderSlice";
import {ExpandMore} from "@mui/icons-material";


export default function UpdateOrder() {
    const {id: orderId} = useParams()
    const {loading, error, isOrderUpdated, orderDetail} = useSelector(state => state.orderState);
    const {user = {}, orderItems = [], shippingInfo = {}, totalPrice = 0, paymentInfo = {}} = orderDetail
    const isPaid = paymentInfo.status === 'succeeded';

    const [orderStatus, setOrderStatus] = useState("Processing");
    const [isOpen, setIsOpen] = useState(false);
    const statuses = [
        'Processing',
        'Shipped',
        'Delivered'
    ]
    const dispatch = useDispatch();

    const handleSubmit = (e) => {
        e.preventDefault();
        const orderData = {};
        orderData.orderStatus = orderStatus;
        dispatch(updateOrder(orderId, orderData));
    }


    useEffect(() => {
        if (isOrderUpdated) {
            toast('Order Updated Successfully', {
                type: 'success', onOpen: () => dispatch(clearOrderUpdated())
            });
            return;
        }
        if (error) {
            toast(error, {
                type: 'error', onOpen: () => dispatch(clearError())
            });
            return;
        }

        dispatch(orderDetailAction(orderId))
    }, [isOrderUpdated, error, dispatch]);


    useEffect(() => {
        if (orderDetail._id) {
            setOrderStatus(orderDetail.orderStatus);
        }
    }, [orderDetail]);

    return (
        <Fragment>
            <div
                className="min-h-screen bg-slate-950 text-slate-100 flex flex-col md:flex-row selection:bg-indigo-500 selection:text-white">
                {/* Sidebar Component */}
                <aside
                    className="w-full md:w-64 shrink-0 bg-slate-900/60 border-r border-slate-800/80 backdrop-blur-md">
                    <Sidebar/>
                </aside>

                {/* Main Content Area */}
                <main className="flex-1 p-4 sm:p-6 lg:p-10 max-w-6xl mx-auto w-full">
                    {/* Header Banner */}
                    <div
                        className="border-b border-slate-800 pb-6 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                            <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">
                                Admin Order Management
                            </span>
                            <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white mt-1 break-all">
                                Order #{orderDetail._id}
                            </h1>
                        </div>
                        <div className="flex items-center gap-3">
                            <span
                                className={`px-3 py-1 rounded-full text-xs font-semibold tracking-wide border ${
                                    isPaid
                                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                                        : "bg-rose-500/10 text-rose-400 border-rose-500/20"
                                }`}
                            >
                                {isPaid ? "PAID" : "NOT PAID"}
                            </span>
                            <span
                                className={`px-3 py-1 rounded-full text-xs font-semibold tracking-wide border ${
                                    orderStatus && orderStatus.includes("Delivered")
                                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                                        : "bg-amber-500/10 text-amber-400 border-amber-500/20"
                                }`}
                            >
                                {orderStatus}
                            </span>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Left & Middle Column: Info & Items */}
                        <div className="lg:col-span-2 space-y-6">
                            {/* Information Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                {/* Shipping Info Card */}
                                <div
                                    className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-md shadow-xl space-y-3">
                                    <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                                        <i className="fa fa-truck text-indigo-400"/> Shipping Info
                                    </h3>
                                    <div className="space-y-1.5 text-sm">
                                        <p className="text-slate-300">
                                            <span className="font-semibold text-slate-100">Name:</span> {user.name}
                                        </p>
                                        <p className="text-slate-300">
                                            <span
                                                className="font-semibold text-slate-100">Phone:</span> {shippingInfo.phoneNo}
                                        </p>
                                        <p className="text-slate-300 leading-relaxed">
                                            <span className="font-semibold text-slate-100">Address:</span>{" "}
                                            {shippingInfo.address}, {shippingInfo.city}, {shippingInfo.postalCode},{" "}
                                            {shippingInfo.state}, {shippingInfo.country}
                                        </p>
                                    </div>
                                </div>

                                {/* Payment Summary Card */}
                                <div
                                    className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-md shadow-xl space-y-3">
                                    <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                                        <i className="fa fa-credit-card text-indigo-400"/> Payment Summary
                                    </h3>
                                    <div className="space-y-2 text-sm">
                                        <div className="flex justify-between items-center text-slate-300">
                                            <span>Status</span>
                                            <span
                                                className={`font-semibold ${isPaid ? "text-emerald-400" : "text-rose-400"}`}>
                                                {isPaid ? "Succeeded" : "Pending"}
                                            </span>
                                        </div>
                                        <div
                                            className="pt-2 border-t border-slate-800 flex justify-between items-center">
                                            <span className="text-sm font-bold text-white">Total Amount</span>
                                            <span className="text-lg font-extrabold text-indigo-400">
                                                ${Number(totalPrice).toFixed(2)}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Order Items Section */}
                            <div
                                className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-md shadow-xl space-y-4">
                                <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                                    <i className="fa fa-box text-indigo-400"/> Order Items
                                </h3>

                                <div className="divide-y divide-slate-800/80">
                                    {orderItems &&
                                        orderItems.map((item) => (
                                            <div
                                                key={item.book}
                                                className="py-4 first:pt-2 last:pb-0 flex items-center justify-between gap-4"
                                            >
                                                <div className="flex items-center gap-4 min-w-0">
                                                    <img
                                                        src={item.image}
                                                        alt={item.name}
                                                        className="w-14 h-14 object-cover rounded-xl border border-slate-800 bg-slate-950 shrink-0"
                                                    />
                                                    <div className="min-w-0">
                                                        <Link
                                                            to={`/book/${item.book}`}
                                                            className="font-medium text-slate-200 hover:text-indigo-400 transition-colors text-sm line-clamp-1"
                                                        >
                                                            {item.name}
                                                        </Link>
                                                        <p className="text-xs text-slate-500 mt-1">
                                                            Qty: {item.quantity} {item.quantity > 1 ? "Pieces" : "Piece"}
                                                        </p>
                                                    </div>
                                                </div>

                                                <p className="font-semibold text-indigo-400 text-sm">
                                                    ${(item.price * item.quantity).toFixed(2)}
                                                </p>
                                            </div>
                                        ))}
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Update Status Panel */}
                        <div className="lg:col-span-1">
                            <div
                                className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-md shadow-xl sticky top-8 space-y-4">
                                <h3 className="text-sm font-semibold text-white uppercase tracking-wider border-b border-slate-800 pb-3">
                                    Update Status
                                </h3>

                                <div className="space-y-4">
                                    <div>
                                        <label htmlFor="order_status_select"
                                               className="block text-xs font-medium text-slate-400 mb-2">
                                            Select Order Status
                                        </label>
                                        <div className="relative w-full">
                                            {/* Trigger Button */}
                                            <button
                                                type="button"
                                                onClick={() => setIsOpen(!isOpen)}
                                                className="w-full flex justify-between items-center bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                                            >
                                                <span>{orderStatus || "Choose a Status..."}</span>
                                                <span
                                                    className={`absolute top-1/4 right-3 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}><ExpandMore/></span>
                                            </button>

                                            {/* Custom Dropdown Menu Container */}
                                            {isOpen && (
                                                <ul className="absolute z-10 w-fit  right-0 bg-slate-950 border border-slate-700 rounded-lg shadow-xl p-2 overflow-hidden">
                                                    {statuses.map((status) => (
                                                        <li
                                                            key={status}
                                                            onClick={() => {
                                                                setOrderStatus(status);
                                                                setIsOpen(false);
                                                            }}
                                                            className="cursor-pointer px-3 py-1 m-1 rounded-lg text-sm text-slate-300 hover:bg-indigo-600 transition-colors"
                                                        >
                                                            {status}
                                                        </li>
                                                    ))}
                                                </ul>
                                            )}
                                        </div>
                                    </div>


                                    <button
                                        disabled={loading}
                                        onClick={handleSubmit}
                                        className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium text-xs rounded-lg shadow-lg shadow-indigo-600/20 transition-all duration-200 uppercase tracking-wide"
                                    >
                                        {loading ? "Updating..." : "Update Status"}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </Fragment>
    )

}