import {Fragment, useEffect, useState} from "react";
import {useDispatch, useSelector} from "react-redux"
import {Link, useParams} from "react-router-dom"
import {orderDetail as orderDetailAction} from "../../actions/orderActions";
import Loader from "../layouts/Loader";
import {CreditCard, Inventory, LocalShipping} from "@mui/icons-material";

export default function OrderDetail() {


    const {orderDetail, loading} = useSelector(state => state.orderState)

    const {
        shippingInfo = {}, user = {}, orderStatus = "Processing", orderItems = [], totalPrice = 0, paymentInfo = {}
    } = orderDetail
    const isPaid = paymentInfo && paymentInfo.status === 'succeeded';
    const dispatch = useDispatch()
    const {id} = useParams()


    useEffect(() => {
        dispatch(orderDetailAction(id))
    }, [id])

    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(orderDetail._id);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error("Failed to copy ID: ", err);
        }
    };

    return (<Fragment>
        {loading ? (<Loader/>) : (<div
            className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-6 lg:p-10 selection:bg-indigo-500 selection:text-white">
            <div className="max-w-4xl mx-auto space-y-8">
                <div
                    className="border-b border-slate-800 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div>
                        <h1 className="text-2xl mb-3 font-bold uppercase tracking-wider text-indigo-400">
                            Order Details
                        </h1>
                        <h1 className="flex items-center font-extrabold tracking-tight text-slate-400 mt-1 break-all">
                            Id:
                            <button
                                onClick={handleCopy}
                                title="Click to copy ID"
                                className="group relative ml-1 flex items-center gap-1.5 rounded-md bg-slate-900/80 px-2.5 py-1 font-mono text-xs text-slate-400 ring-1 ring-slate-800 transition-all hover:bg-slate-800 hover:text-indigo-400 active:scale-95"
                            >
                                <span>#{orderDetail._id}</span>

                                {/* Copy Icon / Feedback */}
                                {copied ? (<span
                                    className="text-indigo-400 font-sans font-medium text-[10px] tracking-wider">Copied</span>) : (
                                    <svg
                                        className="h-3 w-3 opacity-60 transition-opacity group-hover:opacity-100"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        strokeWidth={2}
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            path="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2"
                                        />
                                    </svg>)}
                            </button>
                        </h1>
                    </div>

                    <div className="flex items-center gap-3">
                        <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold tracking-wide border ${isPaid ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : "bg-rose-500/10 text-rose-400 border-rose-500/20"}`}>
                                    {isPaid ? "PAID" : "NOT PAID"}
                            </span>
                        <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold tracking-wide border ${orderStatus && orderStatus.includes("Delivered") ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : "bg-amber-500/10 text-amber-400 border-amber-500/20"}`}>
                            {orderStatus}
                        </span>
                    </div>
                </div>

                {/* Information Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    {/* Shipping Info Card */}
                    <div
                        className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-md shadow-xl space-y-4">
                        <h3 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider flex items-center gap-2">
                            <span><LocalShipping/> </span>Shipping Information
                        </h3>
                        <div className="space-y-2 text-sm">
                            <p className="text-slate-400">
                                <span className="font-semibold text-slate-300">Name:</span> {user.name}
                            </p>
                            <p className="text-slate-400">
                                        <span
                                            className="font-semibold text-slate-300">Phone:</span> {shippingInfo.phoneNo}
                            </p>
                            <p className="text-slate-400 leading-relaxed">
                                <span className="font-semibold text-slate-300">Address:</span>{" "}
                                {shippingInfo.address}, {shippingInfo.city}, {shippingInfo.postalCode},{" "}
                                {shippingInfo.state}, {shippingInfo.country}
                            </p>
                        </div>
                    </div>

                    {/* Payment & Order Summary Card */}
                    <div
                        className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-md shadow-xl space-y-4">
                        <h3 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider flex items-center gap-2">
                            <span><CreditCard/> </span>Payment Summary
                        </h3>
                        <div className="space-y-3 text-sm">
                            <div className="flex justify-between items-center text-slate-300">
                                <span>Payment Status</span>
                                <span
                                    className={`font-semibold ${isPaid ? "text-emerald-400" : "text-rose-400"}`}>
                                        {isPaid ? "Paid" : "Pending"}
                                    </span>
                            </div>
                            <div className="flex justify-between items-center text-slate-300">
                                <span>Order Status</span>
                                <span
                                    className={`font-semibold ${orderStatus && orderStatus.includes("Not Delivered") ? "text-rose-400" : orderStatus.includes("Delivered") ? "text-emerald-400" : "text-amber-400"}`}>{orderStatus}</span>
                            </div>
                            <div className="pt-3 border-t border-slate-800 flex justify-between items-center">
                                <span className="text-base font-bold text-slate-300">Total Amount</span>
                                <span className="text-xl font-extrabold text-indigo-400">
                                        ${Number(totalPrice).toFixed(2)}
                                    </span>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Order Items Section */}
                <div
                    className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-md shadow-xl space-y-4">
                    <h3 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider flex items-center gap-2">
                          <span><Inventory/></span>
                        Purchased Items
                    </h3>

                    <div className=" divide-y divide-slate-800/80">
                        {orderItems && orderItems.map((item) => (<div
                            key={item.book}
                            className="py-4 first:pt-2 last:pb-0 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                        >
                            <div className="flex items-center gap-4 min-w-0">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-16 h-16 object-cover rounded-xl border border-slate-800 bg-slate-950 shrink-0"
                                />
                                <div className="min-w-0">
                                    <Link
                                        to={`/book/${item.book}`}
                                        className="font-medium text-slate-200 hover:text-indigo-400 transition-colors line-clamp-1"
                                    >
                                        {item.name}
                                    </Link>
                                    <p className="text-xs text-slate-500 mt-1">
                                        Qty: {item.quantity} {item.quantity > 1 ? "Pieces" : "Piece"}
                                    </p>
                                </div>
                            </div>

                            <div
                                className="text-right sm:text-right w-full sm:w-auto flex sm:flex-col justify-between items-center sm:items-end">
                                <span className="text-xs text-slate-400 sm:hidden">Price</span>
                                <p className="font-semibold text-slate-400">
                                    ${(item.price * item.quantity).toFixed(2)}
                                </p>
                            </div>
                        </div>))}
                    </div>
                </div>

            </div>
        </div>)}
    </Fragment>)


}