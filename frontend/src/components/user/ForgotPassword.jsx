import {useEffect, useState} from "react";
import {useDispatch, useSelector} from "react-redux";
import {clearAuthError, forgotPassword} from "../../actions/userActions";
import {toast} from "react-toastify";

export default function ForgotPassword() {

    const [email, setEmail] = useState('');
    const dispatch = useDispatch();
    const {message, error} = useSelector(state => state.authState);
    const submitHandler = (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('email', email);
        dispatch(forgotPassword(formData));
    }

    useEffect(() => {
        if (message) {
            toast(message, {
                type: "success",
            })
            setEmail("")
            return;
        }
        if (error) {
            toast(error, {
                type: "error",
                onOpen: () => {
                    dispatch(clearAuthError)
                },
            })
        }

    }, [message, dispatch, error])

    // return (
    //     <div className="row wrapper justify-content-center">
    //         <div className="col-10 col-md-8 col-lg-5">
    //             <form onSubmit={submitHandler} className="shadow-lg p-4 rounded bg-white">
    //                 <h1 className="mb-4 h3 text-center">Forgot Password</h1>
    //
    //                 <div className="mb-3">
    //                     <label htmlFor="email_field" className="form-label">Enter Email</label>
    //                     <input
    //                         type="email"
    //                         id="email_field"
    //                         className="form-control form-control-lg"
    //                         defaultValue=""
    //                         placeholder="name@example.com"
    //                         required
    //                         onChange={(e) => setEmail(e.target.value)}
    //                     />
    //                 </div>
    //
    //                 <div className="d-grid gap-2 mt-4">
    //                     <button
    //                         id="forgot_password_button"
    //                         type="submit"
    //                         className="btn btn-primary btn-lg">
    //                         Send Email
    //                     </button>
    //                 </div>
    //             </form>
    //         </div>
    //     </div>
    //
    // )

    return (
        <div
            className="min-h-screen text-slate-100 flex items-center justify-center p-4 sm:p-6 selection:bg-indigo-500 selection:text-white">
            <div className="w-full max-w-md">
                <div
                    className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 backdrop-blur-md shadow-2xl">
                    <div className="mb-6 text-center">
                        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-2">
                            Forgot Password
                        </h1>
                        <p className="text-sm text-slate-400">
                            Enter your email address and we'll send you a link to reset your password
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
                                type="email"
                                id="email_field"
                                value={email}
                                placeholder="name@example.com"
                                required
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-slate-950/80 border border-slate-800 rounded-lg px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500/50 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                            />
                        </div>

                        <button
                            id="forgot_password_button"
                            type="submit"
                            className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white font-medium text-sm rounded-lg shadow-lg shadow-indigo-600/20 transition-all duration-200 mt-2"
                        >
                            Send Recovery Email
                        </button>
                    </form>
                </div>
            </div>
        </div>
    )

}