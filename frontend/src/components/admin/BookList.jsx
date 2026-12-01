import {Typography, IconButton, Tooltip, TextField, InputAdornment} from "@mui/material";
import {useEffect, useState, useMemo} from "react";
import {Link} from "react-router-dom";
import {DataGrid} from "@mui/x-data-grid";
import {useDispatch, useSelector} from "react-redux";
import {deleteBook, getAdminBooks} from "../../actions/bookActions";
import {clearError} from "../../slices/booksSlice";
import {toast} from "react-toastify";
import Sidebar from "./Sidebar";
import Loader from "../layouts/Loader";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import SearchIcon from "@mui/icons-material/Search";
import PackageIcon from "@mui/icons-material/Inventory2";
import AddIcon from "@mui/icons-material/Add";
import RefreshIcon from "@mui/icons-material/Refresh";
import {clearBookDeleted} from "../../slices/bookSlice";

export default function BookList() {
    const {books = [], loading = true, error} = useSelector((state) => state.booksState);
    const {isBookDeleted, error: bookError} = useSelector((state) => state.bookState);
    const dispatch = useDispatch();

    const [searchText, setSearchText] = useState("");

    useEffect(() => {
        if (error || bookError) {
            toast(error || bookError, {
                type: "error", onOpen: () => dispatch(clearError()),
            });
            return;
        }
        if (isBookDeleted) {
            toast("Book deleted successfully", {
                type: "success", onOpen: () => dispatch(clearBookDeleted()),
            });
            return;
        }
        dispatch(getAdminBooks);
    }, [dispatch, error, bookError, isBookDeleted]);

    // Filter books based on search query
    const filteredBooks = useMemo(() => {
        if (!searchText.trim()) return books;

        const lowerSearch = searchText.toLowerCase();
        console.log(books);
        // return books.filter((book) => book.title?.toLowerCase().includes(lowerSearch) || book._id?.toLowerCase().includes(lowerSearch) || String(book.price).includes(lowerSearch) || String(book.stock).includes(lowerSearch) || String(book.author).includes(lowerSearch) || String(book.description).includes(lowerSearch));
        return books.filter((book) =>
            book._id?.toLowerCase().includes(lowerSearch) ||
            book.title?.toLowerCase().includes(lowerSearch) ||
            book.category?.toLowerCase().includes(lowerSearch) ||
            book.author?.toLowerCase().includes(lowerSearch) ||
            book.publisher?.toLowerCase().includes(lowerSearch) ||
            book.description?.toLowerCase().includes(lowerSearch) ||
            String(book.isbn).includes(lowerSearch) ||
            String(book.price).includes(lowerSearch) ||
            String(book.pages).includes(lowerSearch) ||
            String(book.stock).includes(lowerSearch)
        )
    }, [books, searchText]);

    const rows = filteredBooks.map((book) => ({
        id: book._id, name: book.title, price: `$${Number(book.price).toLocaleString(undefined, {
            minimumFractionDigits: 2, maximumFractionDigits: 2
        })}`, stock: book.stock,
    }));

    const deleteHandler = (e, id) => {
        e.currentTarget.disabled = true;
        dispatch(deleteBook(id));
    };

    const stockBadge = (stock) => {
        if (stock === 0) {
            return "bg-rose-500/10 text-rose-400 ring-1 ring-inset ring-rose-500/20";
        }
        if (stock < 10) {
            return "bg-amber-500/10 text-amber-400 ring-1 ring-inset ring-amber-500/20";
        }
        return "bg-emerald-500/10 text-emerald-400 ring-1 ring-inset ring-emerald-500/20";
    };

    const columns = [{
        field: "id",
        headerName: "Book ID",
        minWidth: 200,
        flex: 1,
        headerAlign: "center",
        renderCell: (params) => (<div className="flex h-full items-center">
            <span
                className="truncate rounded-md bg-slate-900/80! px-2.5 py-1 font-mono text-xs text-slate-400 ring-1 ring-slate-800">
                {params.value}
            </span>
        </div>),
    }, {
        field: "name",
        headerName: "Name",
        flex: 2,
        minWidth: 220,
        headerAlign: "center",
        renderCell: (params) => (<div className="flex h-full items-center">
            <span className="truncate font-medium text-slate-300">
                {params.value}
            </span>
        </div>),
    }, {
        field: "price",
        headerName: "Price",
        flex: 1,
        minWidth: 120,
        headerAlign: "center",
        renderCell: (params) => (<div className="flex h-full w-full items-center justify-center">
            <span className="font-semibold text-indigo-400">
                {params.value}
            </span>
        </div>),
    }, {
        field: "stock",
        headerName: "Stock Status",
        flex: 1.2,
        minWidth: 140,
        headerAlign: "center",
        align: "center",
        renderCell: (params) => {
            const stock = params.value;
            const label = stock === 0 ? "Out of stock" : `${stock} units`;

            return (<div className="flex h-full w-full items-center justify-center">
                <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 text-xs font-medium ${stockBadge(stock)}`}
                >
                    <span
                        className={`h-1.5 w-1.5 rounded-full ${stock === 0 ? "bg-rose-400" : stock < 10 ? "bg-amber-400" : "bg-emerald-400"}`}/>
                    {label}
                </span>
            </div>);
        },
    }, {
        field: "actions",
        headerName: "Actions",
        flex: 1,
        minWidth: 120,
        headerAlign: "center",
        align: "center",
        sortable: false,
        filterable: false,
        disableColumnMenu: true,
        renderCell: (params) => (<div className="flex h-full w-full items-center justify-evenly gap-1">
            <Tooltip title="Edit Book">
                <IconButton
                    component={Link}
                    to={`/admin/book/${params.row.id}`}
                    size="small"
                    className="text-slate-400! transition-colors hover:bg-indigo-500/20! hover:text-indigo-400! p-2!"
                >
                    <EditIcon/>
                </IconButton>
            </Tooltip>

            <Tooltip title="Delete Book">
                <IconButton
                    onClick={(e) => deleteHandler(e, params.row.id)}
                    size="small"
                    className="text-slate-400! transition-colors hover:bg-rose-500/20! hover:text-rose-400! p-2!"
                >
                    <DeleteIcon/>
                </IconButton>
            </Tooltip>
        </div>),
    },];

    return (// <ThemeProvider theme={darkTheme}>
        <div className=" flex min-h-screen font-sans text-slate-100 antialiased">
            {/* Sidebar */}
            <div className=" shrink-0 border-r border-slate-800/60">
                <Sidebar/>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 overflow-x-hidden">
                <div className="mx-auto max-w-[1600px] p-6 sm:p-8 md:p-10">

                    {/* Header Section */}
                    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <div className="flex items-center gap-2 text-indigo-400">
                                <span>
                                    <PackageIcon className="text-3xl!"/>
                                </span>
                                <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                                    Book Inventory
                                </h1>
                            </div>
                            <p className="mt-1 text-sm text-slate-400">
                                Overview, filter, and modify live catalog inventory details.
                            </p>
                        </div>

                        <div className="flex items-center gap-3">
                            <Link
                                to="/admin/book/create"
                                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition-all hover:bg-indigo-500 hover:shadow-indigo-500/30 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 active:scale-[0.98]"
                            >
                                <AddIcon className="text-lg!"/>
                                Add Book
                            </Link>
                        </div>
                    </div>

                    {/* Search Bar & Quick Metrics */}
                    <div
                        className="mb-6 flex flex-col gap-4 rounded-2xl border border-slate-800/80 bg-slate-900/50 p-4 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between">
                        <TextField
                            size="small"
                            placeholder="Search by name, ID, or price..."
                            value={searchText}
                            onChange={(e) => setSearchText(e.target.value)}
                            className="w-full sm:max-w-xs"
                            sx={{
                                "& .MuiOutlinedInput-root": {
                                    backgroundColor: "#020617",
                                    borderRadius: "0.75rem",
                                    color: "#f8fafc",
                                    fontSize: "0.875rem",
                                    "& fieldset": {borderColor: "#1e293b"},
                                    "&:hover fieldset": {borderColor: "#334155"},
                                    "&.Mui-focused fieldset": {borderColor: "#6366f1"},
                                }, "& .MuiInputBase-input::placeholder": {
                                    color: "#64748b", opacity: 1,
                                },
                            }}
                            InputProps={{
                                startAdornment: (<InputAdornment position="start">
                                    <SearchIcon className="text-lg! text-slate-500!"/>
                                </InputAdornment>),
                            }}
                        />

                        <div className="flex items-center gap-4 text-sm font-medium text-slate-400">
                            <span className="rounded-lg bg-slate-800/60 px-3 py-1.5 ring-1 ring-slate-700/50">
                                Total Books: <strong className="text-slate-200">{books.length}</strong>
                            </span>
                            <span className="rounded-lg bg-slate-800/60 px-3 py-1.5 ring-1 ring-slate-700/50">
                                Filtered: <strong className="text-indigo-400">{filteredBooks.length}</strong>
                            </span>
                        </div>
                    </div>

                    {/* Table Display */}
                    {loading ? (<div
                        className="flex flex-col items-center justify-center rounded-2xl border border-slate-800 bg-slate-900/40 py-28 shadow-xl">
                        <Loader/>
                        <span
                            className="mt-4 text-sm font-medium text-slate-400">Fetching inventory data...</span>
                    </div>) : error ? (
                        <div className="rounded-2xl border border-rose-500/20 bg-rose-500/10 p-6 text-center">
                            <Typography sx={{color: "#f43f5e"}} variant="h6" fontWeight={600}>
                                Failed to load books
                            </Typography>
                            <p className="mt-1 text-sm text-slate-400">{error}</p>
                            <button
                                onClick={() => dispatch(getAdminBooks)}
                                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-rose-500/20 px-4 py-2 text-xs font-semibold text-rose-300 hover:bg-rose-500/30"
                            >
                                <RefreshIcon className="text-sm!"/> Retry
                            </button>
                        </div>) : (<div
                        className="">
                        <DataGrid
                            rows={rows}
                            columns={columns}
                            pageSizeOptions={[5, 10, 25, 50]}
                            initialState={{
                                pagination: {
                                    paginationModel: {pageSize: 10, page: 0},
                                },
                            }}
                            disableRowSelectionOnClick
                            rowHeight={60}
                            columnHeaderHeight={52}
                            autoHeight
                            localeText={{
                                noRowsLabel: searchText ? " No books matching your search criteria." : " No books available in the store.",
                            }}
                        />
                    </div>)}
                </div>
            </div>
        </div>
        // </ThemeProvider>
    );
}