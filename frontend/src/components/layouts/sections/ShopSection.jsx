import React, {useEffect, useMemo, useRef, useState} from "react";
import Book from "../../book/Book.jsx";
import {CATEGORIES} from "../../Home.jsx";
import Pagination from "../Pagination.jsx";
import {ExpandMore} from "@mui/icons-material";
import {useNavigate} from "react-router-dom";
import {useSelector} from "react-redux";


export default function ShopSection({
                                        books,
                                        booksCount,
                                        totalPages,
                                        category,
                                        setCategory,
                                        currentPage,
                                        setCurrentPage,
                                        setSort,
                                        sort,
                                        sortOptions
                                    }) {


    const {books: wishlistBooks = []} = useSelector((state) => state.wishlistState);
    const navigate = useNavigate();
    const [query, setQuery] = useState("");
    const setCurrentPageNo = (pageNo) => {
        setCurrentPage(pageNo.selected + 1);

        const shopElement = document.getElementById('shop');
        if (shopElement) {
            navigate('/#shop')
            shopElement.scrollIntoView({behavior: 'smooth'});
        }
    };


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
        <div className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
            <div>
                <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                    <div>
                        <h2 className="font-serif text-3xl font-bold text-indigo-400">Find your next read</h2>
                        <p className="mt-2 text-slate-400">
                            {booksCount} {booksCount === 1 ? "book" : "books"}
                            {category !== "All" && ` in ${category}`}
                            {query && ` matching “${query}”`}
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        <label htmlFor="category_field"
                               className="block text-md font-medium text-slate-300 mb-2">
                            Sort by :
                        </label>
                        <div className="relative w-45" ref={dropdownRef}>
                            {/* Trigger Button */}
                            <button
                                type="button"
                                onClick={() => setIsOpen(!isOpen)}
                                className="w-full flex justify-between items-center bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-sm text-slate-300 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                            >
                                <span>{sort.label || "Choose a category..."}</span>
                                <span
                                    className={`absolute top-1/4 right-3 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}><ExpandMore/></span>
                            </button>

                            {/* Custom Dropdown Menu Container */}
                            {isOpen && (
                                <ul className="absolute z-20 w-full right-0 bg-slate-950 border border-slate-700 rounded-lg shadow-xl p-2 overflow-hidden">
                                    {sortOptions.map((item) => (
                                        <li
                                            key={item.value}
                                            onClick={() => {
                                                setSort(item);
                                                setIsOpen(false);
                                            }}
                                            className={`whitespace-nowrap cursor-pointer px-3 py-1 m-1 rounded-lg text-sm text-slate-300 hover:bg-indigo-600 transition-colors ${
                                                sort === item.value ? "bg-indigo-600/30 text-white font-medium" : ""
                                            }`}
                                        >
                                            {item.label}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </div>
                </div>


                <div className="mt-6 flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Categories">
                    {CATEGORIES.map((c) => (
                        <button
                            key={c}
                            role="tab"
                            aria-selected={category === c}
                            onClick={() => {
                                setCategory(c);
                                setCurrentPage(1);
                            }}
                            className={`shrink-0 rounded-full border px-4 py-2 text-sm transition cursor-pointer ${
                                category === c
                                    ? "border-indigo-400 bg-indigo-400 font-semibold text-slate-950"
                                    : "border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-600"
                            }`}
                        >
                            {c}
                        </button>
                    ))}
                </div>

                <div className="relative mx-auto">
                    {books.length === 0 ? (
                        <div
                            className="mt-12 rounded-2xl border border-dashed border-slate-800 p-12 text-center">
                            <p className="text-slate-300">No books match your search.</p>
                            <button
                                onClick={() => {
                                    setQuery("");
                                    setCategory("All");
                                }}
                                className="mt-4 rounded-full bg-slate-800 px-5 py-2 text-sm font-medium text-slate-100 hover:bg-slate-700"
                            >
                                Clear search and filters
                            </button>
                        </div>
                    ) : (
                        <div
                            className="top-0 left-0 mx-auto w-full mt-8 grid sm:grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
                            {books.map((book) => (
                                <Book key={book._id} wishlistBooks={wishlistBooks} book={book} btn={true}/>
                            ))}
                        </div>
                    )}
                </div>
            </div>
            <div className="flex justify-center container mx-auto p-4 sm:p-6">
                <Pagination totalPages={totalPages} setCurrentPageNo={setCurrentPageNo} currentPage={currentPage}/>
            </div>
        </div>
    )
}