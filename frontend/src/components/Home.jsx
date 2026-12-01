import React, {Fragment, useEffect, useMemo, useRef, useState} from "react";
import MetaData from "./layouts/MetaData";
import {useDispatch, useSelector} from "react-redux";
import Loader from "./layouts/Loader";
import {toast} from "react-toastify";
import {getBooks, getResentBooks, getSampleBooks} from "../actions/bookActions.js";
import ShopSection from "./layouts/sections/ShopSection.jsx";
import NotesSection from "./layouts/sections/NotesSection.jsx";
import HeroSection from "./layouts/sections/HeroSection.jsx";
import ResentBooks from "./layouts/sections/ResentBooks.jsx";
import {ArrowForward, LocalOfferOutlined} from "@mui/icons-material";
import {HashLink} from "react-router-hash-link";

export const CATEGORIES = ["All", "Fiction", "Mystery", "Science", "History", "Children", "Self-growth"];

export default function Home() {


    const [subscribed, setSubscribed] = useState(false);
    const [email, setEmail] = useState("");
    const [category, setCategory] = useState("All");
    const [currentPage, setCurrentPage] = useState(1);
    const dispatch = useDispatch();
    const [sort, setSort] = useState({value: "-isActive", label: "Featured"});


    const sortOptions = [
        {value: "-isActive", label: "Featured"},        // Active/featured items first
        {value: "-ratings", label: "Top rated"},        // High ratings to low
        {value: "-createdAt", label: "Newest arrivals"},// Newest first
        {value: "+createdAt", label: "Oldest"},         // Oldest first
        {value: "+price", label: "Price, low to high"}, // Lowest price first
        {value: "-price", label: "Price, high to low"}  // Highest price first
    ];

    const {
        books = [],
        booksCount,
        resPerPage,
        sampleBooks = [],
        resentBooks = [],
        loading,
        error
    } = useSelector((state) => state.booksState);

    const totalPages = Math.ceil(booksCount / resPerPage);

    const fetchedRef = useRef(false);

    // Toast notifications for errors
    useEffect(() => {
        if (error) {
            return toast.error(error);
        }
    }, [error]);

    // Single Mount Fetch with Ref Guard (Prevents double call in StrictMode / Re-renders)
    useEffect(() => {
        if (fetchedRef.current) return;
        fetchedRef.current = true;

        if (sampleBooks.length === 0) {
            dispatch(getSampleBooks);
        }
        if (resentBooks.length === 0) {
            dispatch(getResentBooks);
        }
    }, [dispatch, sampleBooks.length, resentBooks.length]);

    // Shop books fetch trigger
    useEffect(() => {
        dispatch(getBooks(null, null, category, null, currentPage, sort.value));
    }, [dispatch, category, currentPage, sort]);


    return (
        <Fragment>
            {loading && <Loader/>}
            <div className="flex justify-center flex-col items-center">


                {/* ---------------------------------- Hero Section ---------------------------------- */}
                <section id="home" className="relative bg-slate-900/40 overflow-hidden w-full">
                    <HeroSection sampleBooks={sampleBooks}/>
                </section>


                {/* ---------------------------------- Shop Section ---------------------------------- */}
                <section id="shop" className="scroll-mt-20 border-t border-slate-800 w-full">
                    <ShopSection books={books} booksCount={booksCount} totalPages={totalPages} category={category}
                                 setCategory={setCategory} currentPage={currentPage} setCurrentPage={setCurrentPage}
                                 sort={sort} setSort={setSort} sortOptions={sortOptions}/>
                </section>


                {/* ---------------------------------- Recent Book Section ---------------------------------- */}
                {resentBooks.length > 0 && <section id="new" className="scroll-mt-20 border-t border-b mt-10 border-slate-800 bg-slate-900/40 w-full">
                    <ResentBooks resentBooks={resentBooks}/>
                </section>}


                {/*/!* ---------------------------------- Offer Banner ---------------------------------- *!/*/}

                <section id="offers" className="scroll-mt-20">
                    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                        <div className="relative overflow-hidden rounded-3xl border border-indigo-500/30 bg-slate-900/90 p-8 shadow-2xl backdrop-blur-xl md:p-12">

                            {/* Glowing Ambient Background Accent */}
                            <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />
                            <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl" />

                            {/* Radial Gradient Overlay */}
                            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.25),rgba(255,255,255,0))]" />

                            <div className="relative z-10 grid items-center gap-8 md:grid-cols-[1fr_auto]">

                                {/* Left Content Area */}
                                <div className="space-y-4">

                                    {/* Badge */}
                                    <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-300 backdrop-blur-md">
                                        <span className="relative flex h-2 w-2">
                                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75"></span>
                                            <span className="relative inline-flex h-2 w-2 rounded-full bg-indigo-500"></span>
                                        </span>
                                        Limited Time Offer
                                    </div>

                                    {/* Headline with Highlighted Gradient */}
                                    <h2 className="font-serif text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
                                        Buy 3 books, get{' '}
                                        <span className="bg-linear-to-r from-indigo-400 via-purple-300 to-indigo-200 bg-clip-text text-transparent">
                                            20% OFF
                                        </span>
                                    </h2>

                                    {/* Description */}
                                    <p className="max-w-xl text-base text-slate-300/90 leading-relaxed sm:text-lg">
                                        Mix and match any genres. The discount applies automatically at checkout when three or more books are in your cart. Ends Sunday!
                                    </p>
                                </div>

                                {/* Right Action CTA */}
                                <div className="flex items-center justify-start md:justify-end">
                                    <HashLink
                                        smooth
                                        to={"/#shop"}
                                        className="group relative inline-flex items-center justify-center gap-2 rounded-full bg-indigo-500 px-8 py-4 font-semibold text-white shadow-lg shadow-indigo-500/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-indigo-400 hover:shadow-indigo-500/50 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 focus:ring-offset-slate-900 active:translate-y-0"
                                    >
                                        <span>Start Filling Your Cart</span>
                                        <ArrowForward className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                                    </HashLink>
                                </div>

                            </div>

                            {/* Decorative Corner Icon Badge */}
                            <div className="pointer-events-none absolute -bottom-6 -right-6 opacity-10 text-indigo-300 hidden sm:block">
                                <LocalOfferOutlined style={{ fontSize: 180 }} />
                            </div>

                        </div>
                    </div>
                </section>



                {/* ---------------------------------- Bookseller Notes ----------------------------------*/}
                <section id="notes" className="scroll-mt-20 border-t border-slate-800 bg-slate-900/40 w-full">
                    <NotesSection/>
                </section>

                {/* ---------------------------------- Newsletter (Not Completed) ----------------------------------*/}
                <section className="w-full border-t border-slate-800">
                    <div className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
                        <h2 className="font-serif text-3xl font-bold text-indigo-400 sm:text-4xl">
                            A short list, once a week
                        </h2>
                        <p className="mt-3 text-slate-300">
                            Five books we loved, plus first access to signed copies. No spam, unsubscribe any time.
                        </p>

                        {subscribed ? (
                            <p className="mt-8 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-3.5 font-medium text-emerald-300 backdrop-blur-sm"
                               role="status">
                                You're on the list. Your first email arrives on Friday.
                            </p>
                        ) : (
                            <form
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    if (email.trim()) setSubscribed(true);
                                }}
                                className="mt-8 flex flex-col gap-3 sm:flex-row"
                            >
                                <label htmlFor="email" className="sr-only">Email address</label>
                                <input
                                    id="email"
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="you@example.com"
                                    className="flex-1 rounded-full border border-slate-700/80 bg-slate-900/90 px-5 py-3.5 text-slate-400 placeholder:text-slate-500 transition-all duration-200 focus:border-indigo-400 focus:bg-slate-900 focus:outline-none focus:ring-indigo-400/20"
                                />
                                <button
                                    type="submit"
                                    className="rounded-full bg-indigo-400 px-7 py-3.5 font-semibold text-slate-950 transition-all duration-200 hover:bg-indigo-300 hover:shadow-[0_0_20px_rgba(129,140,248,0.3)] active:scale-[0.98]"
                                >
                                    Join the list
                                </button>
                            </form>
                        )}
                    </div>
                </section>
            </div>

            <MetaData title={"Buy Best Books"}/>
        </Fragment>
    );
}