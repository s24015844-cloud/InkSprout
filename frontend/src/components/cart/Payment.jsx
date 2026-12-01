import {useStripe, useElements} from '@stripe/react-stripe-js';
import {CardNumberElement, CardExpiryElement, CardCvcElement} from '@stripe/react-stripe-js';
import {Fragment, useEffect, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigate} from 'react-router-dom';
import {validateShipping} from '../cart/Shipping'
import axios from "axios"
import {toast} from 'react-toastify';
import {orderCompleted} from '../../slices/cartSlice';
import CheckoutStep from './CheckoutStep';
import MetaData from '../layouts/MetaData';
import {createOrder} from '../../actions/orderActions';
import {clearError as clearOrderError} from '../../slices/orderSlice';
import Loader from "../layouts/Loader.jsx";


export default function Payment() {

    const stripe = useStripe();
    const elements = useElements();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const orderInfo = JSON.parse(sessionStorage.getItem("orderInfo"));
    const {user} = useSelector((state) => state.authState);
    const {items: cartItems, shippingInfo} = useSelector((state) => state.cartState);
    const {error: orderError} = useSelector(state => state.orderState)
    const [btnDisabled, setBtnDisabled] = useState(false)

    const paymentData = {
        amount: Math.round(orderInfo.totalPrice * 100),
        shipping: {
            name: user.name,
            address: {
                city: shippingInfo.city,
                postal_code: shippingInfo.postalCode,
                country: shippingInfo.country,
                state: shippingInfo.state,
                line1: shippingInfo.address
            },
            phone: shippingInfo.phoneNo
        }
    }

    const order = {
        orderItems: cartItems,
        shippingInfo
    }

    if (orderInfo) {
        order.itemsPrice = orderInfo.itemsPrice
        order.taxPrice = orderInfo.taxPrice
        order.shippingPrice = orderInfo.shippingPrice
        order.totalPrice = orderInfo.totalPrice
    }


    useEffect(() => {
        validateShipping(shippingInfo, navigate);
        if (orderError) {
            toast(orderError, {
                type: 'error',
                onOpen: () => {
                    dispatch(clearOrderError)
                }
            })
        }
    }, []);


    const submitHandler = async (e) => {
        e.preventDefault();

        if (!stripe || !elements) {
            toast.error("Stripe is not loaded yet.");
            return;
        }

        setBtnDisabled(true)

        try {
            //  Create PaymentIntent on backend
            const {data: resData} = await axios.post("/api/v1/payment/process", paymentData);
            const clientSecret = resData.client_secret;

            if (!clientSecret) {
                toast.error("Payment initialization failed. Client secret missing.");
                setBtnDisabled(false);
                return;
            }

            //  Get Stripe Card Element
            const cardElement = elements.getElement(CardNumberElement);
            if (!cardElement) {
                toast.error("Card information is not available.");
                setBtnDisabled(false);
                return;
            }

            //  Confirm Payment
            const result = await stripe.confirmCardPayment(clientSecret, {
                payment_method: {
                    card: cardElement,
                    billing_details: {
                        name: user?.name,
                        email: user?.email
                    }
                }
            });

            //  Handle Stripe error
            if (result.error) {
                toast.error(result.error.message);
                setBtnDisabled(false);
                return;
            }

            //  Payment successful
            if (result.paymentIntent.status === "succeeded") {
                toast.success("Payment Success!");

                order.paymentInfo = {
                    id: result.paymentIntent.id,
                    status: result.paymentIntent.status
                }

                console.log(order)
                dispatch(createOrder(order));
                dispatch(orderCompleted());
                navigate("/order/success");
            } else {
                toast.warning("Please try again!");
                setBtnDisabled(false);
            }

        } catch (error) {
            setBtnDisabled(false);
            toast.error(
                error.response?.data?.message || "An unexpected error occurred."
            );
        }
    };

    return (
        <Fragment>
            <MetaData title={'Payment'}/>
            {btnDisabled && <Loader/>}
            <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center py-8 px-4 sm:px-6 lg:px-8 selection:bg-indigo-500 selection:text-white">

                {/* Checkout Steps Tracker */}
                <div className="w-full max-w-4xl mb-10">
                    <CheckoutStep shipping confirmOrder payment/>
                </div>

                {/* Payment Form Container */}
                <div className="w-full max-w-md">
                    <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 backdrop-blur-md shadow-2xl">
                        <div className="mb-6 text-center">
                            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-indigo-400 mb-2">
                                Payment Details
                            </h1>
                            <p className="text-sm text-slate-400">
                                Complete your order securely with credit or debit card
                            </p>
                        </div>

                        <form onSubmit={submitHandler} className="space-y-5">
                            {/* Card Number */}
                            <div>
                                <label htmlFor="card_num_field" className="block text-sm font-medium text-slate-300 mb-2">
                                    Card Number
                                </label>
                                <div className="bg-slate-950/80 border border-slate-800 rounded-lg px-4 py-3 focus-within:border-indigo-500 focus-within:ring-1 focus-within:ring-indigo-500 transition-all">
                                    <CardNumberElement
                                        id="card_num_field"
                                        options={{
                                            style: {
                                                base: {
                                                    color: '#94a3b8',
                                                    fontSize: '14px',
                                                    '::placeholder': {color: '#64748b'}
                                                },
                                                invalid: {color: '#f43f5e'}
                                            }
                                        }}
                                    />
                                </div>
                            </div>

                            {/* Card Expiry & CVC Row */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="card_exp_field" className="block text-sm font-medium text-slate-300 mb-2">
                                        Card Expiry
                                    </label>
                                    <div className="bg-slate-950/80 border border-slate-800 rounded-lg px-4 py-3 focus-within:border-indigo-500 focus-within:ring-1 focus-within:ring-indigo-500 transition-all">
                                        <CardExpiryElement
                                            id="card_exp_field"
                                            options={{
                                                style: {
                                                    base: {
                                                        color: '#94a3b8',
                                                        fontSize: '14px',
                                                        '::placeholder': {color: '#64748b'}
                                                    },
                                                    invalid: {color: '#f43f5e'}
                                                }
                                            }}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="card_cvc_field" className="block text-sm font-medium text-slate-300 mb-2">
                                        Card CVC
                                    </label>
                                    <div className="bg-slate-950/80 border border-slate-800 rounded-lg px-4 py-3 focus-within:border-indigo-500 focus-within:ring-1 focus-within:ring-indigo-500 transition-all">
                                        <CardCvcElement
                                            id="card_cvc_field"
                                            options={{
                                                style: {
                                                    base: {
                                                        color: '#94a3b8',
                                                        fontSize: '14px',
                                                        '::placeholder': {color: '#64748b'}
                                                    },
                                                    invalid: {color: '#f43f5e'}
                                                }
                                            }}
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Pay Button */}
                            <button
                                disabled={btnDisabled}
                                type="submit"
                                className={`w-full py-3.5 px-4 text-white font-medium text-sm rounded-lg shadow-lg shadow-indigo-600/20 transition-all duration-200 mt-4 uppercase tracking-wide ${btnDisabled ? 'text-white/50 cursor-progress bg-slate-500/20': 'cursor-pointer bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700' }`}
                            >
                                Pay - {`$${orderInfo ? orderInfo.totalPrice : '0.00'}`}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </Fragment>
    )

}