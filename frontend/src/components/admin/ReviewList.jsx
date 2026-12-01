import { Typography, IconButton, Tooltip, TextField, InputAdornment } from "@mui/material";
import { useEffect, useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import { useDispatch, useSelector } from "react-redux";
import { clearError, clearReviewDeleted } from "../../slices/bookSlice";
import { toast } from "react-toastify";
import Sidebar from "./Sidebar";
import Loader from "../layouts/Loader";
import DeleteIcon from "@mui/icons-material/Delete";
import SearchIcon from "@mui/icons-material/Search";
import RateReviewIcon from "@mui/icons-material/RateReview";
import StarIcon from "@mui/icons-material/Star";
import RefreshIcon from "@mui/icons-material/Refresh";
import SendIcon from "@mui/icons-material/Send";
import { deleteReview, getReviews } from "../../actions/bookActions";

export default function ReviewList() {
    const { reviews = [], loading = false, error, isReviewDeleted } = useSelector((state) => state.bookState);
    const [bookId, setBookId] = useState("");
    const [hasSearched, setHasSearched] = useState(false);
    const dispatch = useDispatch();

    useEffect(() => {
        if (error) {
            toast(error, {
                type: "error",
                onOpen: () => dispatch(clearError()),
            });
            return;
        }
        if (isReviewDeleted) {
            toast("Review deleted successfully", {
                type: "success",
                onOpen: () => dispatch(clearReviewDeleted()),
            });
            if (bookId.trim()) {
                dispatch(getReviews(bookId));
            }
            return;
        }
    }, [dispatch, error, isReviewDeleted, bookId]);

    const deleteHandler = (e, id) => {
        e.currentTarget.disabled = true;
        dispatch(deleteReview(bookId, id));
    };

    const submitHandler = (e) => {
        e.preventDefault();
        if (!bookId.trim()) {
            toast.error("Please enter a valid Book ID");
            return;
        }
        setHasSearched(true);
        dispatch(getReviews(bookId));
    };

    const ratingBadge = (rating) => {
        if (rating >= 4) {
            return "bg-emerald-500/10 text-emerald-400 ring-1 ring-inset ring-emerald-500/20";
        }
        if (rating >= 2.5) {
            return "bg-amber-500/10 text-amber-400 ring-1 ring-inset ring-amber-500/20";
        }
        return "bg-rose-500/10 text-rose-400 ring-1 ring-inset ring-rose-500/20";
    };

    const columns = [
        {
            field: "id",
            headerName: "Review ID",
            minWidth: 200,
            flex: 1,
            headerAlign: "center",
            renderCell: (params) => (
                <div className="flex h-full items-center">
                    <span className="truncate rounded-md bg-slate-900/80! px-2.5 py-1 font-mono text-xs text-slate-400 ring-1 ring-slate-800">
                        {params.value}
                    </span>
                </div>
            ),
        },
        {
            field: "user",
            headerName: "User",
            flex: 1.5,
            minWidth: 160,
            headerAlign: "center",
            renderCell: (params) => (
                <div className="flex h-full items-center">
                    <span className="truncate font-medium text-slate-300">
                        {params.value}
                    </span>
                </div>
            ),
        },
        {
            field: "comment",
            headerName: "Comment",
            flex: 2.5,
            minWidth: 240,
            headerAlign: "center",
            renderCell: (params) => (
                <div className="flex h-full items-center">
                    <span className="truncate text-sm text-slate-400" title={params.value}>
                        {params.value}
                    </span>
                </div>
            ),
        },
        {
            field: "rating",
            headerName: "Rating",
            flex: 1,
            minWidth: 130,
            headerAlign: "center",
            align: "center",
            renderCell: (params) => {
                const rating = params.value;
                return (
                    <div className="flex h-full w-full items-center justify-center">
                        <span
                            className={`inline-flex items-center gap-1 rounded-full px-3 py-0.5 text-xs font-semibold ${ratingBadge(
                                rating
                            )}`}
                        >
                            <StarIcon className="text-sm!" />
                            {rating} / 5
                        </span>
                    </div>
                );
            },
        },
        {
            field: "actions",
            headerName: "Actions",
            flex: 0.8,
            minWidth: 100,
            headerAlign: "center",
            align: "center",
            sortable: false,
            filterable: false,
            disableColumnMenu: true,
            renderCell: (params) => (
                <div className="flex h-full w-full items-center justify-center">
                    <Tooltip title="Delete Review">
                        <IconButton
                            onClick={(e) => deleteHandler(e, params.row.id)}
                            size="small"
                            className="text-slate-400! transition-colors hover:bg-rose-500/20! hover:text-rose-400! p-2!"
                        >
                            <DeleteIcon />
                        </IconButton>
                    </Tooltip>
                </div>
            ),
        },
    ];

    const rows = reviews.map((review) => ({
        id: review._id,
        rating: review.rating,
        user: review.user?.name || review.user || "N/A",
        comment: review.comment,
    }));

    return (
        <div className="flex min-h-screen font-sans text-slate-100 antialiased">
            {/* Sidebar */}
            <div className="shrink-0 border-r border-slate-800/60">
                <Sidebar />
            </div>

            {/* Main Content Area */}
            <div className="flex-1 overflow-x-hidden">
                <div className="mx-auto max-w-[1600px] p-6 sm:p-8 md:p-10">

                    {/* Header Section */}
                    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <div className="mb-1.5 flex items-center gap-2 text-indigo-400">
                                <RateReviewIcon className="text-lg!" />
                                <span className="text-xs font-semibold uppercase tracking-wider">
                                    Management Console
                                </span>
                            </div>
                            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                                Book Reviews
                            </h1>
                            <p className="mt-1 text-sm text-slate-400">
                                Search book ID to fetch, inspect, and moderate customer feedback.
                            </p>
                        </div>
                    </div>

                    {/* Search Bar & Fetch Controls */}
                    <form
                        onSubmit={submitHandler}
                        className="mb-6 flex flex-col gap-4 rounded-2xl border border-slate-800/80 bg-slate-900/50 p-4 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between"
                    >
                        <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
                            <TextField
                                size="small"
                                placeholder="Enter Book ID (e.g., 60d5ecb4...)"
                                value={bookId}
                                onChange={(e) => setBookId(e.target.value)}
                                className="w-full sm:max-w-md"
                                sx={{
                                    "& .MuiOutlinedInput-root": {
                                        backgroundColor: "#020617",
                                        borderRadius: "0.75rem",
                                        color: "#f8fafc",
                                        fontSize: "0.875rem",
                                        "& fieldset": { borderColor: "#1e293b" },
                                        "&:hover fieldset": { borderColor: "#334155" },
                                        "&.Mui-focused fieldset": { borderColor: "#6366f1" },
                                    },
                                    "& .MuiInputBase-input::placeholder": {
                                        color: "#64748b",
                                        opacity: 1,
                                    },
                                }}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <SearchIcon className="text-lg! text-slate-500!" />
                                        </InputAdornment>
                                    ),
                                }}
                            />

                            <button
                                type="submit"
                                disabled={loading}
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition-all hover:bg-indigo-500 hover:shadow-indigo-500/30 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 active:scale-[0.98] disabled:opacity-50"
                            >
                                <SendIcon className="text-sm!" />
                                Fetch Reviews
                            </button>
                        </div>

                        <div className="flex items-center gap-4 text-sm font-medium text-slate-400">
                            <span className="rounded-lg bg-slate-800/60 px-3 py-1.5 ring-1 ring-slate-700/50">
                                Total Reviews: <strong className="text-indigo-400">{reviews.length}</strong>
                            </span>
                        </div>
                    </form>

                    {/* Table Display */}
                    {loading ? (
                        <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-800 bg-slate-900/40 py-28 shadow-xl">
                            <Loader />
                            <span className="mt-4 text-sm font-medium text-slate-400">
                                Loading review entries...
                            </span>
                        </div>
                    ) : error ? (
                        <div className="rounded-2xl border border-rose-500/20 bg-rose-500/10 p-6 text-center">
                            <Typography sx={{ color: "#f43f5e" }} variant="h6" fontWeight={600}>
                                Failed to load reviews
                            </Typography>
                            <p className="mt-1 text-sm text-slate-400">{error}</p>
                            <button
                                onClick={() => dispatch(getReviews(bookId))}
                                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-rose-500/20 px-4 py-2 text-xs font-semibold text-rose-300 hover:bg-rose-500/30"
                            >
                                <RefreshIcon className="text-sm!" /> Retry
                            </button>
                        </div>
                    ) : (
                        <div>
                            <DataGrid
                                rows={rows}
                                columns={columns}
                                pageSizeOptions={[5, 10, 25, 50]}
                                initialState={{
                                    pagination: {
                                        paginationModel: { pageSize: 10, page: 0 },
                                    },
                                }}
                                disableRowSelectionOnClick
                                rowHeight={60}
                                columnHeaderHeight={52}
                                autoHeight
                                localeText={{
                                    noRowsLabel: hasSearched
                                        ? "No reviews found for this book ID."
                                        : "Enter a Book ID above to load reviews.",
                                }}
                            />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}