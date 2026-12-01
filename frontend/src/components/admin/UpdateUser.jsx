import {Fragment} from "react/jsx-runtime";
import Sidebar from "./Sidebar";
import {useEffect, useRef, useState} from "react";
import {useDispatch, useSelector} from "react-redux";
import {useNavigate, useParams} from "react-router-dom";
import {toast} from "react-toastify";
import {clearError, clearUserUpdated} from "../../slices/userSlice";
import {getUser, updateUser} from "../../actions/userActions";
import {ExpandMore} from "@mui/icons-material";

export default function UpdateUser() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [role, setRole] = useState("");


    const {loading, error, isUserUpdated, user} = useSelector(state => state.userState);
    const {user: authUser} = useSelector(state => state.authState);
    const {id: userId} = useParams()

    const dispatch = useDispatch();
    const navigate = useNavigate();


    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.set("name", name);
        formData.set("email", email);
        formData.set("role", role);
        dispatch(updateUser(userId, formData));
    }

    useEffect(() => {
        if (isUserUpdated) {
            toast('User Updated Successfully', {
                type: 'success', onOpen: () => dispatch(clearUserUpdated())
            });
            return;
        }
        if (error) {
            toast(error, {
                type: 'error', onOpen: () => dispatch(clearError())
            });
            return;
        }

        dispatch(getUser(userId))
    }, [isUserUpdated, error, navigate]);


    useEffect(() => {
        if (user._id) {
            setName(user.name)
            setEmail(user.email)
            setRole(user.role)
        }

    }, [user])


    const isSelf = user?._id === authUser?._id;
    const roles = ['admin', 'user'];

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

    return (<Fragment>
        <div
            className="min-h-screen text-slate-100 flex flex-col md:flex-row selection:bg-indigo-500 selection:text-white">
            {/* Sidebar Component */}
            <aside
                className="w-full md:w-64 shrink-0 bg-slate-900/60 border-r border-slate-800/80 backdrop-blur-md">
                <Sidebar/>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 p-4 sm:p-6 lg:p-10 max-w-4xl mx-auto w-full">
                <div className="mb-8 border-b border-slate-800 pb-4">
                    <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                        Update User Account
                    </h1>
                    <p className="text-sm text-slate-400 mt-1">
                        Modify user privileges, contact details, and account roles
                    </p>
                </div>

                <div
                    className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 backdrop-blur-md shadow-2xl">
                    <form encType="multipart/form-data" onSubmit={handleSubmit} className="space-y-6">

                        {/* User Name */}
                        <div>
                            <label htmlFor="name_field" className="block text-sm font-medium text-slate-300 mb-2">
                                Full Name
                            </label>
                            <input
                                onChange={(e) => setName(e.target.value)}
                                value={name}
                                type="text"
                                id="name_field"
                                placeholder="John Doe"
                                className="w-full bg-slate-950/80 border border-slate-800 rounded-lg px-4 py-2.5 text-sm text-slate-400 placeholder-slate-500/50 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                                required
                            />
                        </div>

                        {/* Email Address */}
                        <div>
                            <label htmlFor="email_field" className="block text-sm font-medium text-slate-300 mb-2">
                                Email Address
                            </label>
                            <input
                                onChange={(e) => setEmail(e.target.value)}
                                value={email}
                                type="email"
                                id="email_field"
                                placeholder="name@example.com"
                                className="w-full bg-slate-950/80 border border-slate-800 rounded-lg px-4 py-2.5 text-sm text-slate-400 placeholder-slate-500/50 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                                required
                            />
                        </div>

                        {/* User Role */}
                        <div>
                            <label
                                htmlFor="role_field"
                                className="block text-sm font-medium text-slate-300 mb-2"
                            >
                                Role Permission
                            </label>
                            <div className="relative w-full" ref={dropdownRef}>
                                {/* Custom Trigger Button */}
                                <button
                                    type="button"
                                    id="role_field"
                                    disabled={isSelf}
                                    onClick={() => setIsOpen(!isOpen)}
                                    className="w-full flex justify-between items-center bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-sm text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <span className="capitalize">{role || "Select a role..."}</span>
                                    <span className={`absolute top-1/4 right-3 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}>
                                    <ExpandMore/>
                                    </span>
                                </button>

                                {/* Custom Dropdown Menu Container */}
                                {isOpen && !isSelf && (
                                    <ul className="absolute z-10 w-1/2 right-0 bg-slate-950 border border-slate-700 rounded-lg shadow-xl p-1 overflow-hidden">
                                        {roles.map((roleOption) => (<li
                                            key={roleOption}
                                            onClick={() => {
                                                setRole(roleOption);
                                                setIsOpen(false);
                                            }}
                                            className={`cursor-pointer px-3 py-2 m-2 rounded-lg text-sm transition-colors capitalize ${role === roleOption ? "bg-indigo-600/30 text-indigo-400 font-medium" : "text-slate-400 hover:bg-indigo-600 hover:text-indigo-100"}`}
                                        >
                                            {roleOption}
                                        </li>))}
                                    </ul>)}
                            </div>

                            {/* Guard message for self-editing */}
                            {isSelf && (<p className="text-xs text-amber-400/90 mt-2">
                                You cannot change your own role while logged in.
                            </p>)}
                        </div>

                        {/* Submit Button */}
                        <div className="pt-4 border-t border-slate-800">
                            <button
                                disabled={loading}
                                id="create_button"
                                type="submit"
                                className="w-full py-3.5 px-4 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium text-sm rounded-lg shadow-lg shadow-indigo-600/20 transition-all duration-200 uppercase tracking-wide"
                            >
                                {loading ? "Updating..." : "Update User"}
                            </button>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    </Fragment>)

}