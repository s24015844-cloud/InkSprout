import React, {Fragment, useEffect, useState, useMemo, useCallback} from "react";
import MetaData from "../layouts/MetaData";
import {getBooks} from "../../actions/bookActions";
import {useDispatch, useSelector} from "react-redux";
import Book from "./Book.jsx";
import {toast} from "react-toastify";
import {useParams} from "react-router-dom";
import Slider from "@mui/material/Slider";
import Rating from '@mui/material/Rating';
import ReactPaginate from "react-paginate";
import Loader from "../layouts/Loader.jsx";
import {CATEGORIES} from "../Home.jsx";
import Pagination from "../layouts/Pagination.jsx";



export default function BookSearch() {
    const {keyword} = useParams();
    const dispatch = useDispatch();
    const {books, loading, error, booksCount, resPerPage} = useSelector(
        (state) => state.booksState
    );

    const [currentPage, setCurrentPage] = useState(1);
    const [category, setCategory] = useState(null);
    const [price, setPrice] = useState([0, 1000]);
    const [priceChanged, setPriceChanged] = useState(price);
    const [rating, setRating] = useState([0, 5]);
    const [sort, setSort] = useState(null);

    // Memoize pagination calculation
    const totalPages = useMemo(() => {
        return Math.ceil((booksCount || 0) / (resPerPage || 1));
    }, [booksCount, resPerPage]);

    // Memoize active filter check flag
    const isFiltered = useMemo(() => {
        return (
            category !== null ||
            rating[0] !== 0 ||
            rating[1] !== 5 ||
            price[0] !== 0 ||
            price[1] !== 1000
        );
    }, [category, rating, price]);

    // Callback handlers to prevent child re-render triggers
    const setCurrentPageNo = useCallback((pageNo) => {
        setCurrentPage(pageNo.selected + 1);
        window.scrollTo({top: 0, behavior: "smooth"});
    }, []);

    const handleResetFilters = useCallback(() => {
        setCategory(null);
        setRating([0, 5]);
        setPrice([0, 1000]);
        setPriceChanged([0, 1000]);
    }, []);

    const handlePriceChange = useCallback((event, newValue) => {
        setPrice(newValue);
    }, []);

    const handlePriceCommit = useCallback(() => {
        setPriceChanged(price);
    }, [price]);


    // Reset page to 1 when search filters change
    useEffect(() => {
        setCurrentPage(1);
    }, [keyword, category, priceChanged, rating]);

    useEffect(() => {
        if (error) {
            toast.error(error);
            return;
        }
        dispatch(getBooks(keyword, priceChanged, category, rating, currentPage, sort));
    }, [error, dispatch, currentPage, keyword, category, priceChanged, rating, sort]);


    const {books: wishlistBooks = []} = useSelector((state) => state.wishlistState);

    // Memoized rendered list of books
    const bookList = useMemo(() => {
        if (!books || books.length === 0) return null;
        return books.map((book) => (
            <Book key={book._id} wishlistBooks={wishlistBooks}  book={book} btn={true}/>
        ));
    }, [books,wishlistBooks]);

    console.log(ReactPaginate);
    return (
        <Fragment>
            <MetaData title="Search Books"/>

            {/* Smooth Full-Screen Loader Overlay */}
            {loading ? (
                <Loader/>
            ) : null}

            {/* Main Interface Content */}
            <div
                className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-6 lg:p-10 selection:bg-indigo-500 selection:text-white">
                <div className="max-w-7xl mx-auto space-y-8">
                    {/* Header Banner */}
                    <div
                        className="border-b border-slate-800 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-indigo-400">
                                Book Search
                            </h1>
                            {keyword && (
                                <p className="text-sm text-slate-400 mt-1">
                                    Showing results for{" "}
                                    <span className="text-indigo-400 font-semibold">"{keyword}"</span>
                                </p>
                            )}
                        </div>


                        <span
                            className="text-xs text-slate-500 font-medium bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg self-start sm:self-auto">
                            <span className="text-indigo-400">{booksCount || 0}</span> Books Found
                        </span>
                    </div>

                    {/* Main Grid Layout */}
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                        {/* Filter Sidebar */}
                        <aside className="lg:col-span-1 space-y-6">
                            <div
                                className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-md shadow-xl sticky top-6 space-y-6">
                                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                                    <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
                                        <i className="fa fa-filter text-indigo-400"/> Filters
                                    </h3>
                                    {isFiltered && (
                                        <button
                                            onClick={handleResetFilters}
                                            className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors"
                                        >
                                            Reset
                                        </button>
                                    )}
                                </div>

                                {/* Price Filter */}
                                <div className="space-y-3">
                                    <div
                                        className="flex justify-between items-center text-xs font-semibold text-slate-400">
                                        <span>Price Range</span>
                                        <span className="text-indigo-400 font-medium">
                                            ${price[0]} - ${price[1]}
                                        </span>
                                    </div>
                                    <div className="px-2">
                                        <Slider
                                            size="small"
                                            value={price}
                                            onChange={handlePriceChange}
                                            onChangeCommitted={handlePriceCommit}
                                            valueLabelDisplay="auto"
                                            valueLabelFormat={(value) => `$${value}`}
                                            min={0}
                                            max={500}
                                            step={5}
                                            sx={{
                                                color: "#6366f1",
                                                "& .MuiSlider-thumb": {
                                                    backgroundColor: "#818cf8",
                                                    "&:hover, &.Mui-focusVisible": {
                                                        boxShadow: "0 0 0 8px rgba(99, 102, 241, 0.16)",
                                                    },
                                                },
                                                "& .MuiSlider-rail": {
                                                    backgroundColor: "#1e293b",
                                                },
                                            }}
                                        />
                                    </div>
                                </div>

                                <hr className="border-slate-800"/>

                                {/* Category Filter */}
                                <div className="space-y-3">
                                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                                        Categories
                                    </h4>
                                    <ul className="space-y-1 max-h-56 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-slate-800">
                                        {CATEGORIES.map((cat) => {
                                            const isActive = category === cat;
                                            return (
                                                <li
                                                    key={cat}
                                                    onClick={() => setCategory(isActive ? null : cat)}
                                                    className={`text-xs px-3 py-2 rounded-lg cursor-pointer transition-all duration-150 flex items-center justify-between ${
                                                        isActive
                                                            ? "bg-indigo-600/20 text-indigo-300 font-semibold border border-indigo-500/30"
                                                            : "text-slate-400 hover:bg-slate-800/60 hover:text-slate-200"
                                                    }`}
                                                >
                                                    <span>{cat}</span>
                                                    {isActive &&
                                                        <i className="fa fa-check text-indigo-400 text-xs"/>}
                                                </li>
                                            );
                                        })}
                                    </ul>
                                </div>

                                <hr className="border-slate-800"/>

                                {/* Rating Filter */}
                                <div className="space-y-3">
                                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                                        Rating Range
                                    </h4>
                                    <div
                                        className="space-y-3 bg-slate-950/40 p-3 rounded-xl border border-slate-800/80">
                                        {/* Minimum Rating */}
                                        <div className="flex items-center justify-between gap-2">
                                            <span
                                                className="text-[11px] font-medium text-slate-400 uppercase">Min</span>
                                            <div className="flex items-center gap-1.5">
                                                <Rating
                                                    name="rating-gte"
                                                    value={rating[0]}
                                                    precision={0.5}
                                                    size="small"
                                                    onChange={(e, newValue) => {
                                                        const val = newValue ?? 0;
                                                        setRating([val > rating[1] ? rating[1] : val, rating[1]]);
                                                    }}
                                                    sx={{
                                                        "& .MuiRating-iconEmpty": {color: "#334155"},
                                                        "& .MuiRating-iconFilled": {color: "#f59e0b"},
                                                    }}
                                                />
                                                <span
                                                    className="text-xs font-semibold text-amber-400 min-w-6 text-right">
                                                    {rating[0]}★
                                                </span>
                                            </div>
                                        </div>

                                        {/* Separator */}
                                        <div className="border-t border-slate-800/60"/>

                                        {/* Maximum Rating */}
                                        <div className="flex items-center justify-between gap-2">
                                            <span
                                                className="text-[11px] font-medium text-slate-400 uppercase">Max</span>
                                            <div className="flex items-center gap-1.5">
                                                <Rating
                                                    name="rating-lte"
                                                    value={rating[1]}
                                                    precision={0.5}
                                                    size="small"
                                                    onChange={(e, newValue) => {
                                                        const val = newValue ?? 5;
                                                        setRating([rating[0], val < rating[0] ? rating[0] : val]);
                                                    }}
                                                    sx={{
                                                        "& .MuiRating-iconEmpty": {color: "#334155"},
                                                        "& .MuiRating-iconFilled": {color: "#f59e0b"},
                                                    }}
                                                />
                                                <span
                                                    className="text-xs font-semibold text-amber-400 min-w-6 text-right">
                                                    {rating[1]}★
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </aside>

                        {/* Book Grid & Results */}
                        <section className="lg:col-span-3 space-y-8">
                            {bookList ? (
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {bookList}
                                </div>
                            ) : (
                                <div
                                    className="bg-slate-900/40 border border-slate-800 rounded-2xl p-12 text-center space-y-3">
                                    <i className="fa fa-search text-4xl text-slate-600"/>
                                    <h3 className="text-lg font-semibold text-slate-300">No Books Found</h3>
                                    <p className="text-sm text-slate-500 max-w-md mx-auto">
                                        We couldn't find any books matching your current criteria. Try
                                        adjusting your filters or search terms.
                                    </p>
                                </div>
                            )}

                            {/* Pagination */}
                            <div>
                                <Pagination setCurrentPageNo={setCurrentPageNo} currentPage={currentPage}
                                            totalPages={totalPages}/>
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </Fragment>
    );
}