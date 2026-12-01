import {useEffect, useState} from "react"
import {useDispatch, useSelector} from "react-redux";
import {clearAuthError, updatePassword} from "../../actions/userActions";
import {toast} from "react-toastify";

export default function UpdatePassword() {

    const {isUpdated, error,} = useSelector(state => state.authState)
    const [oldPassword, setOldPassword] = useState("")
    const [password, setPassword] = useState("")
    const dispatch = useDispatch()
    const submitHandler = (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append("oldPassword", oldPassword)
        formData.append("password", password)
        dispatch(updatePassword(formData))
    }

    useEffect(() => {
        if (isUpdated) {
            toast('Password updated successfully', {
                type: 'success',
            })
            setOldPassword("")
            setPassword("")
            return
        }
        if (error) {
            toast(error, {
                type: 'error',
                onOpen: () => dispatch(clearAuthError)
            })
        }
    }, [isUpdated, error, dispatch])

    // return (
    //     <div className="row wrapper">
    //         <div className="col-10 col-lg-5">
    //             <form onSubmit={submitHandler} className="shadow-lg">
    //                 <h1 className="mt-2 mb-5">Update Password</h1>
    //                 <div className="form-group">
    //                     <label htmlFor="old_password_field">Old Password</label>
    //                     <input
    //                         onChange={(e) => setOldPassword(e.target.value)}
    //                         type="password"
    //                         id="old_password_field"
    //                         className="form-control"
    //                         value={oldPassword}
    //                     />
    //                 </div>
    //
    //                 <div className="form-group">
    //                     <label htmlFor="new_password_field">New Password</label>
    //                     <input
    //                         onChange={(e) => setPassword(e.target.value)}
    //                         type="password"
    //                         id="new_password_field"
    //                         className="form-control"
    //                         value={password}
    //                     />
    //                 </div>
    //
    //                 <button type="submit" className="btn update-btn btn-block mt-4 mb-3">Update Password</button>
    //             </form>
    //         </div>
    //     </div>
    // )

    return (
        <div
            className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4 sm:p-6 selection:bg-indigo-500 selection:text-white">
            <div className="w-full max-w-md">
                <div
                    className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 backdrop-blur-md shadow-2xl">
                    <div className="mb-6 text-center">
                        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-2">
                            Update Password
                        </h1>
                        <p className="text-sm text-slate-400">
                            Choose a strong new password to protect your account
                        </p>
                    </div>

                    <form onSubmit={submitHandler} className="space-y-5">
                        <div>
                            <label
                                htmlFor="old_password_field"
                                className="block text-sm font-medium text-slate-300 mb-2"
                            >
                                Old Password
                            </label>
                            <input
                                onChange={(e) => setOldPassword(e.target.value)}
                                type="password"
                                id="old_password_field"
                                value={oldPassword}
                                placeholder="••••••••"
                                className="w-full bg-slate-950/80 border border-slate-800 rounded-lg px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500/50 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                                required
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="new_password_field"
                                className="block text-sm font-medium text-slate-300 mb-2"
                            >
                                New Password
                            </label>
                            <input
                                onChange={(e) => setPassword(e.target.value)}
                                type="password"
                                id="new_password_field"
                                value={password}
                                placeholder="••••••••"
                                className="w-full bg-slate-950/80 border border-slate-800 rounded-lg px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500/50 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white font-medium text-sm rounded-lg shadow-lg shadow-indigo-600/20 transition-all duration-200 mt-2"
                        >
                            Update Password
                        </button>
                    </form>
                </div>
            </div>
        </div>
    )

}