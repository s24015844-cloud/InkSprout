import React, {useMemo} from "react";
import {useSelector} from "react-redux";
import {Link} from "react-router-dom";
import {Favorite} from "@mui/icons-material";
import Book from "../book/Book.jsx";

export default function Wishlist() {
    const {books = []} = useSelector((state) => state.wishlistState);

    return (
        <div
            className="min-h-screen bg-slate-950 text-slate-100 px-4 py-8 sm:px-6 lg:px-12 selection:bg-indigo-500 selection:text-white">
            <div className="max-w-7xl mx-auto">
                {books.length === 0 ? (
                    <div
                        className="min-h-[60vh] flex flex-col items-center justify-center text-center bg-slate-900/60 border border-slate-800/80 rounded-3xl p-8 backdrop-blur-md shadow-2xl">
                        <div
                            className="w-20 h-20 bg-rose-500/10 rounded-full flex items-center justify-center mb-5 text-rose-400 ring-1 ring-rose-500/20">
                            <Favorite sx={{fontSize: 40}}/>
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-bold text-slate-400 mb-2">
                            Your <span className="text-rose-500/70"> Wishlist </span> is <span
                            className="text-indigo-400">Empty</span>
                        </h2>
                        <p className="text-slate-400 text-sm max-w-md mb-6 leading-relaxed">
                            Looks like you haven't saved any books yet. Explore our catalog and find your next great
                            read!
                        </p>
                        <Link
                            to="/"
                            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white font-medium text-sm rounded-xl shadow-lg shadow-indigo-600/25 transition-all duration-200"
                        >
                            Explore Books
                        </Link>
                    </div>
                ) : (
                    <div>
                        {/* Header Section */}
                        <div
                            className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-8 border-b border-slate-800/80 gap-4">
                            <div>
                                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-indigo-400">
                                    Your Wishlist
                                </h1>
                                <p className="text-slate-400 text-sm mt-1">
                                    Saved items you'd like to read or buy later.
                                </p>
                            </div>
                            <span
                                className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 self-start sm:self-auto">
                                {books.length} {books.length === 1 ? "Item" : "Items"}
                            </span>
                        </div>

                        {/* Responsive Responsive Grid Container */}
                        <div
                            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 justify-items-center">
                            {books.map((book) => (
                                <div key={book._id} className="w-full max-w-70">
                                    <Book book={book} wishlistBooks={books} btn={true}/>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}