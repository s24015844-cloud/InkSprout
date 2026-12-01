import {Fragment, useEffect, useMemo, useState} from "react";
import MetaData from "../layouts/MetaData";
import {DataGrid} from '@mui/x-data-grid';
import {IconButton, Paper, Tooltip, Typography} from '@mui/material';
import {useDispatch, useSelector} from "react-redux";
import {userOrders as userOrdersAction} from "../../actions/orderActions";
import {Link} from "react-router-dom";
import {toast} from "react-toastify";
import {clearError, clearOrderDeleted} from "../../slices/orderSlice";
import {Visibility} from "@mui/icons-material";

export default function UserOrders() {

    const {userOrders = [], error} = useSelector(state => state.orderState)
    const dispatch = useDispatch()
    const [searchText, setSearchText] = useState("");

    useEffect(() => {
        if (error) {
            toast(error, {
                type: "error",
                onOpen: () => dispatch(clearError()),
            });
            return;
        }
        // if (isOrderDeleted) {
        //     toast("Order deleted successfully", {
        //         type: "success",
        //         onOpen: () => dispatch(clearOrderDeleted()),
        //     });
        //     return;
        // }
        dispatch(userOrdersAction)
    }, [dispatch, error])


    const filteredOrders = useMemo(() => {
        if (!searchText.trim()) return userOrders;

        const lowerSearch = searchText.toLowerCase();
        return userOrders.filter(
            (order) =>
                order._id?.toLowerCase().includes(lowerSearch) ||
                order.orderStatus?.toLowerCase().includes(lowerSearch) ||
                String(order.totalPrice).includes(lowerSearch) ||
                String(order.orderItems?.length).includes(lowerSearch)
        );
    }, [userOrders, searchText]);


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
            field: 'id',
            headerName: 'Order ID',
            minWidth: 200,
            flex: 1,
            headerAlign: 'center',
            renderCell: (params) => (
                <div className="flex h-full items-center">
                    <span
                        className="truncate rounded-md bg-slate-900/80! px-2.5 py-1 font-mono text-xs text-slate-400 ring-1 ring-slate-800">
                        {params.value}
                    </span>
                </div>
            )
        },
        {
            field: 'noOfItems',
            headerName: 'Number of Items',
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
            field: 'amount',
            headerName: 'Amount',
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
                            <span className={`h-1.5 w-1.5 rounded-full ${dotColor}`}/>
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
            renderCell: (params) => {
                const orderId = params.row.id;
                return (
                    <Link
                        to={`/order/${orderId}`}
                        className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-600/20 hover:bg-indigo-600 text-indigo-400 hover:text-white border border-indigo-500/30 transition-all duration-200 shadow-sm"
                    >
                        <span>
                        <Visibility/>
                        </span>
                    </Link>
                );
            }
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
        <Fragment>
            <MetaData title="My Orders"/>

            <div
                className="min-h-screen  text-slate-100 p-4 sm:p-6 lg:p-10 selection:bg-indigo-500 selection:text-white">
                <div className="max-w-6xl mx-auto space-y-6">

                    {/* Header Section */}
                    <div className="border-b border-slate-800 pb-4">
                        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-indigo-400">
                            My Orders
                        </h1>
                        <p className="text-sm text-slate-400 mt-1">
                            Track, view details, and monitor the status of your past purchases
                        </p>
                    </div>

                    {/* Table Container */}
                    {/*<DataGrid*/}
                    {/*    rows={rows}*/}
                    {/*    columns={columns*/}
                    {/*        //     .map(col => {*/}
                    {/*        //     if (col.field === 'amount') {*/}
                    {/*        //         return {*/}
                    {/*        //             ...col,*/}
                    {/*        //             renderCell: (params) => (*/}
                    {/*        //                 <span className="font-semibold text-slate-200">*/}
                    {/*        //                     ${Number(params.value).toFixed(2)}*/}
                    {/*        //                 </span>*/}
                    {/*        //             )*/}
                    {/*        //         };*/}
                    {/*        //     }*/}
                    {/*        //     if (col.field === 'status') {*/}
                    {/*        //         return {*/}
                    {/*        //             ...col,*/}
                    {/*        //             renderCell: (params) => {*/}
                    {/*        //                 const status = params.value;*/}
                    {/*        //                 const isDelivered = status && status.includes('Delivered');*/}
                    {/*        //                 return (*/}
                    {/*        //                     <span*/}
                    {/*        //                         className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold tracking-wide ${*/}
                    {/*        //                             isDelivered*/}
                    {/*        //                                 ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'*/}
                    {/*        //                                 : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'*/}
                    {/*        //                         }`}*/}
                    {/*        //                     >*/}
                    {/*        //                         {status}*/}
                    {/*        //                     </span>*/}
                    {/*        //                 );*/}
                    {/*        //             }*/}
                    {/*        //         };*/}
                    {/*        //     }*/}
                    {/*        //     if (col.field === 'actions') {*/}
                    {/*        //         return {*/}
                    {/*        //             ...col,*/}
                    {/*        //             renderCell: (params) => {*/}
                    {/*        //                 const orderId = params.row.id;*/}
                    {/*        //                 return (*/}
                    {/*        //                     <Link*/}
                    {/*        //                         to={`/order/${orderId}`}*/}
                    {/*        //                         className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-600/20 hover:bg-indigo-600 text-indigo-400 hover:text-white border border-indigo-500/30 transition-all duration-200 shadow-sm"*/}
                    {/*        //                     >*/}
                    {/*        //                         <i className="fa fa-eye text-xs" aria-hidden="true"/>*/}
                    {/*        //                     </Link>*/}
                    {/*        //                 );*/}
                    {/*        //             }*/}
                    {/*        //         };*/}
                    {/*        //     }*/}
                    {/*        //     return col;*/}
                    {/*        // })*/}
                    {/*    }*/}
                    {/*    initialState={{*/}
                    {/*        pagination: {*/}
                    {/*            paginationModel: {pageSize: 5},*/}
                    {/*        },*/}
                    {/*    }}*/}
                    {/*    pageSizeOptions={[5, 10, 25]}*/}
                    {/*    disableRowSelectionOnClick*/}
                    {/*    autoHeight*/}
                    {/*/>*/}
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
                                    ? "No orders matching your search criteria."
                                    : "No orders placed yet.",
                            }}
                        />
                    </div>
                </div>
            </div>
        </Fragment>
    )

}
