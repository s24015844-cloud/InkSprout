import { Typography, IconButton, Tooltip, TextField, InputAdornment } from "@mui/material";
import { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { DataGrid } from "@mui/x-data-grid";
import { useDispatch, useSelector } from "react-redux";
import { clearError, clearOrderDeleted } from "../../slices/orderSlice";
import { toast } from "react-toastify";
import Sidebar from "./Sidebar";
import Loader from "../layouts/Loader";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import SearchIcon from "@mui/icons-material/Search";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import RefreshIcon from "@mui/icons-material/Refresh";
import { deleteOrder, getAdminOrders } from "../../actions/orderActions";

export default function OrderList() {
    const { adminOrders = [], loading = true, error, isOrderDeleted } = useSelector((state) => state.orderState);
    const dispatch = useDispatch();

    const [searchText, setSearchText] = useState("");

    useEffect(() => {
        if (error) {
            toast(error, {
                type: "error",
                onOpen: () => dispatch(clearError()),
            });
            return;
        }
        if (isOrderDeleted) {
            toast("Order deleted successfully", {
                type: "success",
                onOpen: () => dispatch(clearOrderDeleted()),
            });
            return;
        }
        dispatch(getAdminOrders);
    }, [dispatch, error, isOrderDeleted]);

    // Filter orders based on search query
    const filteredOrders = useMemo(() => {
        if (!searchText.trim()) return adminOrders;

        const lowerSearch = searchText.toLowerCase();
        return adminOrders.filter(
            (order) =>
                order._id?.toLowerCase().includes(lowerSearch) ||
                order.orderStatus?.toLowerCase().includes(lowerSearch) ||
                String(order.totalPrice).includes(lowerSearch) ||
                String(order.orderItems?.length).includes(lowerSearch)
        );
    }, [adminOrders, searchText]);

    const deleteHandler = (e, id) => {
        e.currentTarget.disabled = true;
        dispatch(deleteOrder(id));
    };

    const statusBadge = (status) => {
        if (status?.includes("Delivered")) {
            return "bg-emerald-500/10 text-emerald-400 ring-1 ring-inset ring-emerald-500/20";
        }
        if (status?.includes("Processing")) {
            return "bg-amber-500/10 text-amber-400 ring-1 ring-inset ring-amber-500/20";
        }
        return "bg-rose-500/10 text-rose-400 ring-1 ring-inset ring-rose-500/20";
    };

    const columns = [
        {
            field: "id",
            headerName: "Order ID",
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
            field: "noOfItems",
            headerName: "Items",
            flex: 1,
            minWidth: 120,
            headerAlign: "center",
            align: "center",
            renderCell: (params) => (
                <div className="flex h-full w-full items-center justify-center">
                    <span className="font-medium text-slate-300">
                        {params.value} {params.value === 1 ? "item" : "items"}
                    </span>
                </div>
            ),
        },
        {
            field: "amount",
            headerName: "Total Amount",
            flex: 1,
            minWidth: 140,
            headerAlign: "center",
            align: "center",
            renderCell: (params) => (
                <div className="flex h-full w-full items-center justify-center">
                    <span className="font-semibold text-indigo-400">
                        {params.value}
                    </span>
                </div>
            ),
        },
        {
            field: "status",
            headerName: "Order Status",
            flex: 1.2,
            minWidth: 150,
            headerAlign: "center",
            align: "center",
            renderCell: (params) => {
                const status = params.value;
                const dotColor = status?.includes("Delivered")
                    ? "bg-emerald-400"
                    : status?.includes("Processing")
                        ? "bg-amber-400"
                        : "bg-rose-400";

                return (
                    <div className="flex h-full w-full items-center justify-center">
                        <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 text-xs font-medium ${statusBadge(
                                status
                            )}`}
                        >
                            <span className={`h-1.5 w-1.5 rounded-full ${dotColor}`} />
                            {status}
                        </span>
                    </div>
                );
            },
        },
        {
            field: "actions",
            headerName: "Actions",
            flex: 1,
            minWidth: 120,
            headerAlign: "center",
            align: "center",
            sortable: false,
            filterable: false,
            disableColumnMenu: true,
            renderCell: (params) => (
                <div className="flex h-full w-full items-center justify-evenly gap-1">
                    <Tooltip title="Edit Order">
                        <IconButton
                            component={Link}
                            to={`/admin/order/${params.row.id}`}
                            size="small"
                            className="text-slate-400! transition-colors hover:bg-indigo-500/20! hover:text-indigo-400! p-2!"
                        >
                            <EditIcon />
                        </IconButton>
                    </Tooltip>

                    <Tooltip title="Delete Order">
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

    const rows = filteredOrders.map((order) => ({
        id: order._id,
        noOfItems: order.orderItems?.length || 0,
        amount: `$${Number(order.totalPrice || 0).toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        })}`,
        status: order.orderStatus,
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
                            <div className="flex items-center gap-2 text-indigo-400">
                                <span>
                                    <ReceiptLongIcon className="text-3xl!"/>
                                </span>
                                <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                                    Customer Orders
                                </h1>
                            </div>
                            <p className="mt-1 text-sm text-slate-400">
                                Overview, search, and manage store fulfillment and dispatch status.
                            </p>
                        </div>
                    </div>

                    {/* Search Bar & Quick Metrics */}
                    <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-slate-800/80 bg-slate-900/50 p-4 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between">
                        <TextField
                            size="small"
                            placeholder="Search by ID, status, or amount..."
                            value={searchText}
                            onChange={(e) => setSearchText(e.target.value)}
                            className="w-full sm:max-w-xs"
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

                        <div className="flex items-center gap-4 text-sm font-medium text-slate-400">
                            <span className="rounded-lg bg-slate-800/60 px-3 py-1.5 ring-1 ring-slate-700/50">
                                Total Orders: <strong className="text-slate-200">{adminOrders.length}</strong>
                            </span>
                            <span className="rounded-lg bg-slate-800/60 px-3 py-1.5 ring-1 ring-slate-700/50">
                                Filtered: <strong className="text-indigo-400">{filteredOrders.length}</strong>
                            </span>
                        </div>
                    </div>

                    {/* Table Display */}
                    {loading ? (
                        <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-800 bg-slate-900/40 py-28 shadow-xl">
                            <Loader />
                            <span className="mt-4 text-sm font-medium text-slate-400">
                                Fetching order records...
                            </span>
                        </div>
                    ) : error ? (
                        <div className="rounded-2xl border border-rose-500/20 bg-rose-500/10 p-6 text-center">
                            <Typography sx={{ color: "#f43f5e" }} variant="h6" fontWeight={600}>
                                Failed to load orders
                            </Typography>
                            <p className="mt-1 text-sm text-slate-400">{error}</p>
                            <button
                                onClick={() => dispatch(getAdminOrders)}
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
                                    noRowsLabel: searchText
                                        ? "No orders matching your search criteria."
                                        : "No orders placed yet.",
                                }}
                            />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}