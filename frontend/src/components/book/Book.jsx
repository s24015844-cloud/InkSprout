import React, {useMemo} from "react";
import {Link} from "react-router-dom";
import {Favorite, FavoriteBorder, Star} from "@mui/icons-material";
import Rating from "@mui/material/Rating";
import {useDispatch} from "react-redux";
import {addWishlistItem} from "../../actions/wishlistActions.js";
import {addWishlistItemSuccess, removeWishlistItem} from "../../slices/wishlistSlice.js";

export default function Book({book, wishlistBooks, btn}) {
    const dispatch = useDispatch();

    const itemExistingInWishlist = useMemo(() => {
        if (!book?._id || !Array.isArray(wishlistBooks)) return null;
        return wishlistBooks.find(b => b?._id === book._id);
    }, [wishlistBooks, book?._id]);

    function wishlistHandler() {
        if (!book?._id) return;

        if (itemExistingInWishlist) {
            dispatch(removeWishlistItem(book._id));
        } else {
            dispatch(addWishlistItemSuccess({ book }));
        }
    }

    return (
        <div
            className="group relative flex w-full flex-col overflow-hidden rounded-xl border border-slate-400/20 bg-slate-900 transition-all duration-300 hover:border-indigo-500/50 hover:shadow-lg hover:shadow-indigo-500/10">
            {/* Image Container */}
            <div className="relative p-4 sm:p-6 pb-2">
                <div
                    className="overflow-hidden rounded-lg transition-transform duration-300 group-hover:-translate-y-1">
                    <img
                        src={book.images[0]?.image}
                        alt={book.title}
                        className="w-full h-auto aspect-3/4 object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                </div>

                {btn && (
                    <>
                        <span
                            className="absolute left-3 top-3 z-10 rounded-full bg-slate-950/90 px-2.5 py-1 text-xs font-medium text-indigo-400">
                            {book.category}
                        </span>
                        <button
                            type="button"
                            onClick={wishlistHandler}
                            className="absolute right-3 top-3 z-10 rounded-full bg-slate-950/90 p-1.5 text-slate-300 transition-colors hover:text-rose-400"
                        >
                            {itemExistingInWishlist ? <Favorite className="text-rose-400 text-xl!"/> :
                                <FavoriteBorder className="text-xl!"/>}
                        </button>
                    </>
                )}
            </div>

            {/* Content Container */}
            <div className="flex flex-1 flex-col p-4 pt-2">
                <h3 className="font-serif text-lg font-semibold leading-snug text-indigo-400 transition-colors group-hover:text-indigo-300 line-clamp-1">
                    {book.title}
                </h3>
                <p className="text-sm text-slate-400">{book.author}</p>

                <div className="mt-2 flex items-center gap-2 text-xs text-slate-500">
                    <Rating
                        name="half-rating-read"
                        value={book.ratings}
                        precision={0.1}
                        readOnly
                        className="text-xl!"
                        emptyIcon={
                            <Star
                                className="text-slate-300/20! opacity-100!"
                                fontSize="inherit"
                            />
                        }
                    />
                    <span>reviews ({book.reviews?.length || 0})</span>
                </div>

                {btn && (
                    <div className="mt-auto flex items-center justify-between pt-6 relative">
                        <span className="text-lg font-semibold text-slate-300">
                            ${book.price?.toFixed(2)}
                        </span>

                        <Link
                            to={`/book/${book._id}`}
                            className="absolute -bottom-4 -right-4 rounded-br-xl rounded-tl-2xl bg-gradient-to-r from-slate-400 to-indigo-500 px-4 py-2 text-sm font-semibold text-slate-950 transition-all duration-300 group-hover:px-8 group-hover:py-3 group-hover:from-indigo-400 group-hover:to-indigo-300"
                        >
                            View Details
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}