import {Typography, IconButton, Tooltip, TextField, InputAdornment} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import SearchIcon from "@mui/icons-material/Search";
import PeopleIcon from "@mui/icons-material/People";
import RefreshIcon from "@mui/icons-material/Refresh";
import {useEffect, useState, useMemo} from "react";
import {Link} from "react-router-dom";
import {DataGrid} from "@mui/x-data-grid";
import {useDispatch, useSelector} from "react-redux";
import {toast} from "react-toastify";
import Sidebar from "./Sidebar";
import Loader from "../layouts/Loader";
import {deleteUser, getAllUsers} from "../../actions/userActions";
import {clearError, clearUserDeleted} from "../../slices/userSlice";

export default function UserList() {
    const {users = [], loading = true, error, isUserDeleted} = useSelector((state) => state.userState);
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
        if (isUserDeleted) {
            toast("User deleted successfully", {
                type: "success",
                onOpen: () => dispatch(clearUserDeleted()),
            });
            return;
        }
        dispatch(getAllUsers);
    }, [dispatch, error, isUserDeleted]);

    // Filter Users based on search query
    const filteredUsers = useMemo(() => {
        if (!searchText.trim()) return users;

        const lowerSearch = searchText.toLowerCase();
        return users.filter(
            (user) =>
                user.name?.toLowerCase().includes(lowerSearch) ||
                user._id?.toLowerCase().includes(lowerSearch) ||
                user.email?.toLowerCase().includes(lowerSearch) ||
                user.role?.toLowerCase().includes(lowerSearch)
        );
    }, [users, searchText]);

    const deleteHandler = (e, id) => {
        e.currentTarget.disabled = true;
        dispatch(deleteUser(id));
    };

    const roleBadge = (role) => {
        if (role?.toLowerCase() === "admin") {
            return "bg-indigo-500/10 text-indigo-400 ring-1 ring-inset ring-indigo-500/20";
        }
        return "bg-slate-500/10 text-slate-400 ring-1 ring-inset ring-slate-500/20";
    };

    const columns = [
        {
            field: "id",
            headerName: "User ID",
            minWidth: 200,
            flex: 1,
            headerAlign: "center",
            renderCell: (params) => (
                <div className="flex h-full items-center">
                    <span
                        className="truncate rounded-md bg-slate-900/80! px-2.5 py-1 font-mono text-xs text-slate-400 ring-1 ring-slate-800">
                        {params.value}
                    </span>
                </div>
            ),
        },
        {
            field: "name",
            headerName: "Name",
            flex: 1.8,
            minWidth: 180,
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
            field: "email",
            headerName: "Email",
            flex: 2,
            minWidth: 200,
            headerAlign: "center",
            renderCell: (params) => (
                <div className="flex h-full items-center">
                    <span className="truncate text-slate-400">
                        {params.value}
                    </span>
                </div>
            ),
        },
        {
            field: "role",
            headerName: "Role",
            flex: 1,
            minWidth: 120,
            headerAlign: "center",
            align: "center",
            renderCell: (params) => {
                const role = params.value;
                const isAdmin = role?.toLowerCase() === "admin";

                return (
                    <div className="flex h-full w-full items-center justify-center">
                        <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 text-xs font-medium capitalize ${roleBadge(
                                role
                            )}`}
                        >
                            <span
                                className={`h-1.5 w-1.5 rounded-full ${
                                    isAdmin ? "bg-indigo-400" : "bg-slate-400"
                                }`}
                            />
                            {role}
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
                    <Tooltip title="Edit User">
                        <IconButton
                            component={Link}
                            to={`/admin/user/${params.row.id}`}
                            size="small"
                            className="text-slate-400! transition-colors hover:bg-indigo-500/20! hover:text-indigo-400! p-2!"
                        >
                            <EditIcon/>
                        </IconButton>
                    </Tooltip>

                    <Tooltip title="Delete User">
                        <IconButton
                            onClick={(e) => deleteHandler(e, params.row.id)}
                            size="small"
                            className="text-slate-400! transition-colors hover:bg-rose-500/20! hover:text-rose-400! p-2!"
                        >
                            <DeleteIcon/>
                        </IconButton>
                    </Tooltip>
                </div>
            ),
        },
    ];

    const rows = filteredUsers.map((user) => ({
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
    }));

    return (
        <div className="flex min-h-screen font-sans text-slate-100 antialiased">
            {/* Sidebar */}
            <div className="shrink-0 border-r border-slate-800/60">
                <Sidebar/>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 overflow-x-hidden">
                <div className="mx-auto max-w-[1600px] p-6 sm:p-8 md:p-10">

                    {/* Header Section */}
                    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <div className="flex items-center text-indigo-400 gap-2">
                            <span>
                                <PeopleIcon className="text-4xl!"/>
                            </span>
                                <h1 className="flex items-center text-2xl font-bold tracking-tight sm:text-3xl">
                                    User Directory
                                </h1>
                            </div>
                            <p className="mt-1 text-sm text-slate-400">
                                Overview, filter, and manage registered account credentials and permissions.
                            </p>
                        </div>
                    </div>

                    {/* Search Bar & Quick Metrics */}
                    <div
                        className="mb-6 flex flex-col gap-4 rounded-2xl border border-slate-800/80 bg-slate-900/50 p-4 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between">
                        <TextField
                            size="small"
                            placeholder="Search by name, ID, email, or role..."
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
                                },
                                "& .MuiInputBase-input::placeholder": {
                                    color: "#64748b",
                                    opacity: 1,
                                },
                            }}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <SearchIcon className="text-lg! text-slate-500!"/>
                                    </InputAdornment>
                                ),
                            }}
                        />

                        <div className="flex items-center gap-4 text-sm font-medium text-slate-400">
                            <span className="rounded-lg bg-slate-800/60 px-3 py-1.5 ring-1 ring-slate-700/50">
                                Total Users: <strong className="text-slate-300">{users.length}</strong>
                            </span>
                            <span className="rounded-lg bg-slate-800/60 px-3 py-1.5 ring-1 ring-slate-700/50">
                                Filtered: <strong className="text-indigo-300">{filteredUsers.length}</strong>
                            </span>
                        </div>
                    </div>

                    {/* Table Display */}
                    {loading ? (
                        <div
                            className="flex flex-col items-center justify-center rounded-2xl border border-slate-800 bg-slate-900/40 py-28 shadow-xl">
                            <Loader/>
                            <span className="mt-4 text-sm font-medium text-slate-400">
                                Fetching user directory...
                            </span>
                        </div>
                    ) : error ? (
                        <div className="rounded-2xl border border-rose-500/20 bg-rose-500/10 p-6 text-center">
                            <Typography sx={{color: "#f43f5e"}} variant="h6" fontWeight={600}>
                                Failed to load users
                            </Typography>
                            <p className="mt-1 text-sm text-slate-400">{error}</p>
                            <button
                                onClick={() => dispatch(getAllUsers)}
                                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-rose-500/20 px-4 py-2 text-xs font-semibold text-rose-300 hover:bg-rose-500/30"
                            >
                                <RefreshIcon className="text-sm!"/> Retry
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
                                        paginationModel: {pageSize: 10, page: 0},
                                    },
                                }}
                                disableRowSelectionOnClick
                                rowHeight={60}
                                columnHeaderHeight={52}
                                autoHeight
                                localeText={{
                                    noRowsLabel: searchText
                                        ? "No users match your search criteria."
                                        : "No users found in database.",
                                }}
                            />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}