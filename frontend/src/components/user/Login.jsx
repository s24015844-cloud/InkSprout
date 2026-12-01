import {Fragment, useEffect, useState} from "react";
import MetaData from "../layouts/MetaData";
import {clearAuthError, login} from "../../actions/userActions";
import {useDispatch, useSelector} from "react-redux";
import {toast} from "react-toastify";
import {Link, useLocation, useNavigate} from "react-router-dom";

export default function Login() {


    const {loading, error, isAuthenticated} = useSelector(state => state.authState)
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("")
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation()
    const redirect = location.search ? '/' + location.search.split('=')[1] : '/'

    const submitHandler = (e) => {
        e.preventDefault();
        dispatch(login(email, password))
    }

    useEffect(() => {
        if (isAuthenticated) {
            navigate(redirect);
        }
        if (error) {
            toast(error, {
                type: "error",
                onOpen: () => {
                    dispatch(clearAuthError)
                }
            })
            return
        }
    }, [error, isAuthenticated, dispatch, navigate])


    return (
        <Fragment>
            <MetaData title={"Login"}/>
            <div
                className="min-h-screen  text-slate-100 flex items-center justify-center p-4 sm:p-6 selection:bg-indigo-500 selection:text-white">
                <div className="w-full max-w-md">
                    <div
                        className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 backdrop-blur-md shadow-2xl">
                        <div className="mb-6 text-center">
                            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-indigo-400 mb-2">
                                Welcome Back
                            </h1>
                            <p className="text-sm text-slate-400">
                                Enter your credentials to access your account
                            </p>
                        </div>

                        <form onSubmit={submitHandler} className="space-y-5">
                            <div>
                                <label
                                    htmlFor="email_field"
                                    className="block text-sm font-medium text-slate-300 mb-2"
                                >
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

                            <div>
                                <div className="flex items-center justify-between mb-2">
                                    <label
                                        htmlFor="password_field"
                                        className="block text-sm font-medium text-slate-300"
                                    >
                                        Password
                                    </label>
                                    <Link
                                        to={'/password/forgot'}
                                        className="text-xs text-indigo-400 hover:text-indigo-300 font-medium transition-colors"
                                    >
                                        Forgot Password?
                                    </Link>
                                </div>
                                <input
                                    onChange={(e) => setPassword(e.target.value)}
                                    value={password}
                                    type="password"
                                    id="password_field"
                                    placeholder="••••••••"
                                    className="w-full bg-slate-950/80 border border-slate-800 rounded-lg px-4 py-2.5 text-sm text-slate-400 placeholder-slate-500/50 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                                    required
                                />
                            </div>

                            <button
                                disabled={loading}
                                id="login_button"
                                type="submit"
                                className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed text-white font-medium text-sm rounded-lg shadow-lg shadow-indigo-600/20 transition-all duration-200 mt-2"
                            >
                                {loading ? "LOGGING IN..." : "LOGIN"}
                            </button>
                        </form>

                        <div className="mt-6 text-center border-t border-slate-800/80 pt-4">
                            <p className="text-sm text-slate-400">
                                Don't have an account?{" "}
                                <Link
                                    to={'/register'}
                                    className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors ml-1"
                                >
                                    Register Here
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </Fragment>
    )
}