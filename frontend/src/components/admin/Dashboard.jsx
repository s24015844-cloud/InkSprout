import {useEffect} from "react";
import Sidebar from "./Sidebar";
import {useSelector, useDispatch} from "react-redux";
import {getAdminBooks} from "../../actions/bookActions";
import {getAllUsers} from "../../actions/userActions";
import {getAdminOrders} from "../../actions/orderActions";
import {Link} from "react-router-dom";
import {WarningSharp, ChevronRightSharp, ShoppingBag, Inventory, People, MonetizationOn} from '@mui/icons-material';

export default function Dashboard() {

    const {books = []} = useSelector(state => state.booksState)
    const {adminOrders = []} = useSelector(state => state.orderState)
    const {users = []} = useSelector(state => state.userState)
    const dispatch = useDispatch()
    let outOfStock = 0;

    books.forEach(book => {
        if (book.stock === 0) {
            outOfStock += 1;
        }
    });

    useEffect(() => {
        dispatch(getAdminBooks)
        dispatch(getAllUsers)
        dispatch(getAdminOrders)
    }, [dispatch])


    let totalPice = 0
    if (adminOrders.length > 0) {
        adminOrders.forEach(order => {
            totalPice = totalPice + order.totalPrice
        })
    }

    return (
        <div
            className="min-h-screen text-slate-100 flex flex-col md:flex-row selection:bg-indigo-500 selection:text-white">
            {/* Sidebar Wrapper */}
            <aside
                className="w-full md:w-64 shrink-0 bg-slate-900/60 border-r border-slate-800/80 backdrop-blur-md">
                <Sidebar/>
            </aside>

            {/* Main Content Dashboard */}
            <main className="flex-1 p-6 sm:p-8 lg:p-10 max-w-7xl mx-auto w-full">
                <div className="mb-8 border-b border-slate-800 pb-4">
                    <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-indigo-400">
                        Dashboard Overview
                    </h1>
                    <p className="text-sm text-slate-500 mt-1">
                        Manage sales, inventory, orders, and registered accounts
                    </p>
                </div>

                {/* Total Revenue Highlight Banner */}
                <div
                    className="mb-8 bg-gradient-to-r from-indigo-900/40 via-slate-900/60 to-slate-900/40 border border-indigo-500/30 rounded-2xl p-6 sm:p-8 backdrop-blur-md shadow-2xl relative overflow-hidden">
                    <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
                            Total Revenue
                        </span>
                            <h2 className="text-3xl sm:text-4xl font-extrabold text-indigo-300 mt-1">
                                ${totalPice.toFixed(2)}
                            </h2>
                        </div>
                        <div
                            className="w-12 h-12 bg-indigo-500/10 border border-indigo-500/20 rounded-xl flex items-center justify-center text-indigo-400">
                            {/*<i className="fa fa-dollar-sign text-2xl" aria-hidden="true"/>*/}
                            <MonetizationOn/>
                        </div>
                    </div>
                </div>

                {/* Metrics Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

                    {/* Books Card */}
                    <div
                        className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 backdrop-blur-md shadow-xl flex flex-col justify-between transition-all hover:border-slate-700">
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <span
                                    className="text-xs font-medium text-slate-400 uppercase tracking-wider">Books</span>
                                <p className="text-2xl sm:text-3xl font-extrabold text-slate-300 mt-1">{books.length}</p>
                            </div>
                            <div
                                className="w-10 h-10 bg-slate-800/80 rounded-lg flex items-center justify-center text-slate-300">
                                {/*<i className="fa fa-box text-lg" aria-hidden="true"/>*/}
                                <Inventory/>
                            </div>
                        </div>
                        <Link to="/admin/books"
                              className="inline-flex items-center justify-between w-full pt-3 border-t border-slate-800 text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors">
                            <span>View Details</span>
                            <ChevronRightSharp/>
                        </Link>
                    </div>

                    {/* Orders Card */}
                    <div
                        className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 backdrop-blur-md shadow-xl flex flex-col justify-between transition-all hover:border-slate-700">
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <span
                                    className="text-xs font-medium text-slate-400 uppercase tracking-wider">Orders</span>
                                <p className="text-2xl sm:text-3xl font-extrabold text-slate-300 mt-1">{adminOrders.length}</p>
                            </div>
                            <div
                                className="w-10 h-10 bg-slate-800/80 rounded-lg flex items-center justify-center text-slate-300">
                                <ShoppingBag/>
                            </div>
                        </div>
                        <Link to="/admin/orders"
                              className="inline-flex items-center justify-between w-full pt-3 border-t border-slate-800 text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors">
                            <span>View Details</span>
                            <ChevronRightSharp/>
                        </Link>
                    </div>

                    {/* Users Card */}
                    <div
                        className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 backdrop-blur-md shadow-xl flex flex-col justify-between transition-all hover:border-slate-700">
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <span
                                    className="text-xs font-medium text-slate-400 uppercase tracking-wider">Users</span>
                                <p className="text-2xl sm:text-3xl font-extrabold text-slate-300 mt-1">{users.length}</p>
                            </div>
                            <div
                                className="w-10 h-10 bg-slate-800/80 rounded-lg flex items-center justify-center text-slate-300">
                                <People/>
                            </div>
                        </div>
                        <Link to="/admin/users"
                              className="inline-flex items-center justify-between w-full pt-3 border-t border-slate-800 text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors">
                            <span>View Details</span>
                            <ChevronRightSharp/>
                        </Link>
                    </div>


                    {/* Out of Stock Card */}

                    <div
                        className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 backdrop-blur-md shadow-xl flex flex-col justify-between transition-all hover:border-slate-700">
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Out of Stock</span>
                                <p className="text-2xl sm:text-3xl font-extrabold text-rose-400 mt-1">{outOfStock}</p>
                            </div>
                            <div
                                className="w-10 h-10 bg-rose-500/10 border border-rose-500/20 rounded-lg flex items-center justify-center text-rose-400">
                                <WarningSharp/>
                            </div>
                        </div>
                        <div className="pt-3 border-t border-slate-800 text-xs text-slate-500 font-medium">
                            Requires Inventory Update
                        </div>
                    </div>

                </div>
            </main>
        </div>
    )


}