import {Fragment, useEffect, useRef, useState} from "react"
import {useDispatch, useSelector} from "react-redux"
import {countries} from "countries-list"
import {saveShippingInfo} from "../../slices/cartSlice"
import {useNavigate} from "react-router-dom"
import CheckoutStep from "./CheckoutStep";
import {toast} from "react-toastify";
import {ExpandMore, Search} from "@mui/icons-material";

export const validateShipping = (shippingInfo, navigate) => {
    if (
        !shippingInfo?.address ||
        !shippingInfo?.city ||
        !shippingInfo?.state ||
        !shippingInfo?.country ||
        !shippingInfo?.phoneNo ||
        !shippingInfo?.postalCode
    ) {
        toast.error('Please Fill the Shipping Information');
        navigate('/shipping');
    }
};

export default function Shipping() {

    const {shippingInfo = {}} = useSelector(state => state.cartState) || {};
    const [address, setAddress] = useState(shippingInfo?.address || "");
    const [city, setCity] = useState(shippingInfo?.city || "");
    const [phoneNo, setPhoneNo] = useState(shippingInfo?.phoneNo || "");
    const [postalCode, setPostalCode] = useState(shippingInfo?.postalCode || "");
    const [country, setCountry] = useState(shippingInfo?.country || "");
    const [state, setState] = useState(shippingInfo?.state || "");

    const countriesList = Object.values(countries)
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const submitHandler = (e) => {
        e.preventDefault()
        dispatch(saveShippingInfo({address, city, phoneNo, postalCode, country, state}))
        navigate('/order/confirm')
    }

    const [searchTerm, setSearchTerm] = useState("")
    // Filter countries based on user input

    const filteredCountries = countriesList.filter((item) =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase())
    )

    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);
    // Close the dropdown if the user clicks outside of it
    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);




    return (
        <Fragment>
            <div
                className="min-h-screen text-slate-100 flex flex-col items-center py-8 px-4 sm:px-6 lg:px-8 selection:bg-indigo-500 selection:text-white">

                {/* Progress/Checkout Steps Tracker */}
                <div className="w-full max-w-4xl mb-10">
                    <CheckoutStep shipping/>
                </div>

                {/* Form Container */}
                <div className="w-full max-w-2xl">
                    <div
                        className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-10 backdrop-blur-md shadow-2xl">
                        <div className="mb-8 border-b border-slate-800 pb-5">
                            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-indigo-400">
                                Shipping Information
                            </h1>
                            <p className="text-sm text-slate-400 mt-2">
                                Please enter your delivery details below
                            </p>
                        </div>

                        <form onSubmit={submitHandler} className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                            {/* Address (Full Width) */}
                            <div className="sm:col-span-2">
                                <label htmlFor="address_field"
                                       className="block text-sm font-medium text-slate-300 mb-2">
                                    Street Address
                                </label>
                                <input
                                    type="text"
                                    id="address_field"
                                    value={address}
                                    onChange={(e) => setAddress(e.target.value)}
                                    placeholder="123 Main St, Apt 4B"
                                    className="w-full bg-slate-950/80 border border-slate-800 rounded-lg px-4 py-2.5 text-sm text-slate-400 placeholder-slate-500/50 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                                    required
                                />
                            </div>

                            {/* City (Half Width) */}
                            <div>
                                <label htmlFor="city_field" className="block text-sm font-medium text-slate-300 mb-2">
                                    City
                                </label>
                                <input
                                    type="text"
                                    id="city_field"
                                    value={city}
                                    onChange={(e) => setCity(e.target.value)}
                                    placeholder="New York"
                                    className="w-full bg-slate-950/80 border border-slate-800 rounded-lg px-4 py-2.5 text-sm text-slate-400 placeholder-slate-500/50 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                                    required
                                />
                            </div>

                            {/* State (Half Width) */}
                            <div>
                                <label htmlFor="state_field" className="block text-sm font-medium text-slate-300 mb-2">
                                    State / Province
                                </label>
                                <input
                                    type="text"
                                    id="state_field"
                                    value={state}
                                    onChange={(e) => setState(e.target.value)}
                                    placeholder="NY"
                                    className="w-full bg-slate-950/80 border border-slate-800 rounded-lg px-4 py-2.5 text-sm text-slate-400 placeholder-slate-500/50 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                                    required
                                />
                            </div>

                            {/* Postal Code (Half Width) */}
                            <div>
                                <label htmlFor="postal_code_field"
                                       className="block text-sm font-medium text-slate-300 mb-2">
                                    Postal / Zip Code
                                </label>
                                <input
                                    type="text"
                                    id="postal_code_field"
                                    value={postalCode}
                                    onChange={(e) => setPostalCode(e.target.value)}
                                    placeholder="10001"
                                    className="w-full bg-slate-950/80 border border-slate-800 rounded-lg px-4 py-2.5 text-sm text-slate-400 placeholder-slate-500/50 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                                    required
                                />
                            </div>

                            {/* Country (Half Width with Search) */}
                            <div>
                                <label htmlFor="country_field"
                                       className="block text-sm font-medium text-slate-300 mb-2">
                                    Country
                                </label>
                                <div className="relative w-full" ref={dropdownRef} >
                                    {/* Trigger Button */}
                                    <button
                                        type="button"
                                        onClick={() => setIsOpen(!isOpen)}
                                        className="w-full flex justify-between items-center bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-sm text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                                    >
                                        <span>{country || "Choose a country..."}</span>
                                        <span
                                            className={`absolute top-1/4 right-3 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}><ExpandMore/></span>
                                    </button>

                                    {/* Custom Dropdown Menu Container */}
                                    {isOpen && (
                                        <div className="absolute z-10 w-full left-0 bg-slate-950 border border-slate-700 rounded-lg shadow-xl p-2">
                                            {/* Search Input */}
                                            <div className="flex items-center border border-slate-800 rounded-md px-3 py-1 mb-1 bg-slate-900">
                                                <Search className="text-xl! text-slate-400! mr-2"/>
                                                <input
                                                    type="text"
                                                    placeholder="Search country..."
                                                    value={searchTerm}
                                                    onChange={(e) => setSearchTerm(e.target.value)}
                                                    className="w-full bg-transparent text-xs focus:outline-none"
                                                    autoFocus
                                                />
                                            </div>

                                            {/* List of Filtered Countries */}
                                            <ul className="max-h-52 overflow-y-scroll">
                                                {filteredCountries.length > 0 ? (
                                                    filteredCountries.map((item, i) => (
                                                        <li
                                                            key={i}
                                                            onClick={() => {
                                                                setCountry(item.name);
                                                                setIsOpen(false);
                                                                setSearchTerm(""); // reset search on select
                                                            }}
                                                            className="cursor-pointer px-3 py-1.5 m-1 rounded-lg text-sm text-slate-400 hover:bg-indigo-600 hover:text-indigo-100 transition-colors"
                                                        >
                                                            {item.name}
                                                        </li>
                                                    ))
                                                ) : (
                                                    <li className="px-3 py-2 text-sm text-slate-500 text-center">
                                                        No countries found
                                                    </li>
                                                )}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Phone No (Full Width) */}
                            <div className="sm:col-span-2">
                                <label htmlFor="phone_field" className="block text-sm font-medium text-slate-300 mb-2">
                                    Phone Number
                                </label>
                                <input
                                    type="tel"
                                    id="phone_field"
                                    value={phoneNo}
                                    onChange={(e) => setPhoneNo(e.target.value)}
                                    placeholder="+1 (555) 000-0000"
                                    className="w-full bg-slate-950/80 border border-slate-800 rounded-lg px-4 py-2.5 text-sm text-slate-400 placeholder-slate-500/50 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                                    required
                                />
                            </div>

                            {/* Submit Button */}
                            <div className="sm:col-span-2 mt-4 border-t border-slate-800 pt-6">
                                <button
                                    id="shipping_btn"
                                    type="submit"
                                    className="w-full py-3.5 px-4 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white font-medium text-sm rounded-lg shadow-lg shadow-indigo-600/20 transition-all duration-200 uppercase tracking-wide"
                                >
                                    Continue To Confirm Order
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </Fragment>
    )
}