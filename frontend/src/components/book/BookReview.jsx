import Rating from "@mui/material/Rating";
import {Star} from "@mui/icons-material";

export default function BookReview({ reviews = [] }) {
    return (
        <div className="w-full text-slate-100">
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-800">
                <h3 className="text-xl font-bold tracking-wide text-indigo-400">
                    Customer Reviews ({reviews ? reviews.length : 0})
                </h3>
            </div>

            {reviews && reviews.length > 0 ? (
                <div className="space-y-4">
                    {reviews.map((review) => {
                        const userName = review?.user?.name || "Anonymous";
                        const initial = userName.charAt(0).toUpperCase();

                        return (
                            <div
                                key={review._id}
                                className="p-5 rounded-xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-sm transition-all hover:border-slate-700"
                            >
                                {/* Header: User Info & Rating */}
                                <div className="flex items-center justify-between mb-3">
                                    <div className="flex items-center space-x-3">
                                        {/* User Avatar */}
                                        <div className="w-10 h-10 rounded-full bg-indigo-600/30 border border-indigo-500/40 text-indigo-300 font-semibold flex items-center justify-center text-sm shadow-inner">
                                            {initial}
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-semibold text-slate-300">
                                                {userName}
                                            </h4>
                                            <p className="text-xs text-slate-400">Verified Buyer</p>
                                        </div>
                                    </div>

                                    {/* Star Rating */}
                                    <div className="flex items-center space-x-1 bg-slate-800/80 px-2.5 py-1 rounded-lg border border-slate-700/50">
                                        <Rating
                                            name="half-rating-read"
                                            value={review.rating}
                                            precision={0.1}
                                            readOnly
                                            className="text-lg!"
                                            emptyIcon={
                                                <Star
                                                    className="text-slate-300/20! opacity-100!"
                                                    fontSize="inherit"
                                                />
                                            }
                                        />

                                        <span className="text-xs font-medium text-amber-400 ml-1.5">
                                            {(review.rating || 0).toFixed(1)}
                                        </span>
                                    </div>
                                </div>

                                {/* Review Comment */}
                                <p className="text-slate-300 text-sm leading-relaxed mt-2 pl-1">
                                    {review.comment}
                                </p>
                            </div>
                        );
                    })}
                </div>
            ) : (
                /* Empty State */
                <div className="text-center py-10 px-4 rounded-xl border border-dashed border-slate-800 bg-slate-900/30">
                    <p className="text-slate-400 text-sm">
                        No reviews yet. Be the first to share your thoughts!
                    </p>
                </div>
            )}
        </div>
    );
}