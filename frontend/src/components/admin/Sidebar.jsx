import {Link} from "react-router-dom";
import {NavDropdown} from "react-bootstrap";
import {useNavigate} from "react-router-dom";
import {useSelector} from "react-redux";
import {AddCircle, Dashboard, ExpandMore, FormatListBulleted} from "@mui/icons-material";
import {useEffect, useRef, useState} from "react";


export default function Sidebar() {

    const navigate = useNavigate();
    const {user} = useSelector(state => state.authState);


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


    return (<div className=" w-64 h-full bg-slate-900 text-slate-300 flex flex-col border-r border-slate-800 shadow-xl">
        {/* Header / Brand Logo */}
        <div className="flex items-center gap-3 px-6 py-5 border-b border-slate-800/80">
            <div
                className="h-9 w-9 rounded-lg bg-indigo-600 flex items-center justify-center text-indigo-100 font-bold text-lg shadow-md shadow-indigo-500/20">
                <Dashboard/>
            </div>
            <div>
                <h1 className="font-semibold text-slate-100 text-base leading-tight">Admin Panel</h1>
                <p className="text-xs text-slate-500">Management System</p>
            </div>
        </div>

        {/* Navigation Section */}
        <nav id="sidebar" className="flex-1 overflow-y-auto px-4 py-6">
            <p className="px-3 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
                Main Menu
            </p>

            <ul className="space-y-1.5">
                {/* Dashboard Link */}
                <li>
                    <Link
                        to="/admin/dashboard"
                        className="border-b border-slate-600 flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-900 transition-colors duration-150 group"
                    >
                        <i className="bi bi-speedometer2 text-slate-400 group-hover:text-indigo-400 text-lg transition-colors"></i>
                        <span>Dashboard</span>
                    </Link>
                </li>

                {/* Orders Link */}
                <li>
                    <Link
                        to="/admin/orders"
                        className="border-b border-slate-600 flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-900 transition-colors duration-150 group"
                    >
                        <i className="bi bi-cart3  text-slate-400 group-hover:text-indigo-400 text-lg transition-colors"></i>
                        <span>Orders</span>
                    </Link>
                </li>

                {/* Users Link */}
                <li>
                    <Link
                        to="/admin/users"
                        className="border-b border-slate-600 flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-900 transition-colors duration-150 group"
                    >
                        <i className="bi bi-people text-slate-400 group-hover:text-indigo-400 text-lg transition-colors"></i>
                        <span>Users</span>
                    </Link>
                </li>

                {/* Reviews Link */}
                <li>
                    <Link
                        to="/admin/reviews"
                        className="border-b border-slate-600 flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-900 transition-colors duration-150 group"
                    >
                        <i className="bi bi-star text-slate-400 group-hover:text-indigo-400 text-lg transition-colors"></i>
                        <span>Reviews</span>
                    </Link>
                </li>

                {/* Books Link */}
                <li className="relative w-full" ref={dropdownRef} >
                    {/* Custom Trigger Button */}
                    <button
                        type="button"
                        onClick={() => setIsOpen(!isOpen)}
                        className="w-full relative flex items-center justify-between border-b border-slate-600 py-2.5 px-3 text-slate-300 hover:bg-slate-900/80 rounded-lg transition-colors duration-150"
                    >
                        <span
                            className="flex items-center gap-3 text-sm font-medium text-slate-300 hover:text-white">
                            <i className="bi bi-box-seam text-slate-400 group-hover:text-indigo-400 text-lg transition-colors"></i>
                            <span>Books</span>
                        </span>
                        <span
                            className={`absolute top-1/4 right-1/20 transition-transform duration-300 text-slate-400 ${isOpen ? "rotate-180" : ""}`}>
                            <ExpandMore/>
                        </span>
                    </button>

                    {/* Submenu Options */}
                    {isOpen && (<div
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg py-1 shadow-lg overflow-hidden">
                        <button
                            type="button"
                            onClick={() => {
                                navigate("/admin/books");
                                setIsOpen(false);
                            }}
                            className="flex w-full items-center gap-2.5 px-4 py-2 text-sm text-slate-300 hover:text-white hover:bg-indigo-600/20 transition-colors"
                        >
                            <span className="text-slate-400 text-base">
                                <FormatListBulleted/>
                            </span>
                            <span>All Books</span>
                        </button>

                        <button
                            type="button"
                            onClick={() => {
                                navigate("/admin/book/create");
                                setIsOpen(false);
                            }}
                            className="flex w-full items-center gap-2.5 px-4 py-2 text-sm text-slate-300 hover:text-white hover:bg-indigo-600/20 transition-colors"
                        >
                            <span className="text-slate-400 text-base">
                                <AddCircle/>
                            </span>
                            <span>Create Book</span>
                        </button>
                    </div>)}
                </li>

            </ul>
        </nav>

        {/* Footer Profile Section */}
        <div className="p-4 border-t border-slate-800/80 bg-slate-950/50">
            <div className="flex items-center gap-3">
                <div
                    className="h-8 w-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-300 font-medium text-xs">
                    <img
                        src={user.avatar || '/images/default_avatar.jpg'}
                        alt={user.name || "Avatar"}
                        className="w-full h-full rounded-full"/>
                </div>
                <div className="flex-1 truncate">
                    <p className="text-xs font-medium text-slate-200 truncate">{user.name}</p>
                    <p className="text-[10px] text-slate-500 truncate">{user.email}</p>
                </div>
            </div>
        </div>
    </div>)
}