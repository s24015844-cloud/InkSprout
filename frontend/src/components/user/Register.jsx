import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearAuthError, register } from "../../actions/userActions";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export default function Register() {
    const [avatar, setAvatar] = useState("")
    const [avatarPreview, setAvatarPreview] = useState("/images/default_avatar.jpg");
    const [userData, setUserData] = useState({
        name: "",
        email: "",
        password: ""
    })
    const dispatch = useDispatch();
    const { loading, error, isAuthenticated } = useSelector((state) => state.authState);
    const navigate = useNavigate();

    const onChange = (e) => {
        if (e.target.name === 'avatar') {
            const reader = new FileReader()
            reader.onload = () => {
                if (reader.readyState === 2) {
                    setAvatarPreview(reader.result)
                    setAvatar(e.target.files[0])
                }
            }
            reader.readAsDataURL(e.target.files[0])
        } else {
            setUserData({ ...userData, [e.target.name]: e.target.value });
        }
    }


    const submitHandler = (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append("name", userData.name);
        formData.append("email", userData.email);
        formData.append("password", userData.password);
        formData.append("avatar", avatar);
        dispatch(register(formData))
    }


    useEffect(() => {
        if (isAuthenticated) {
            navigate("/")
            return
        }
        if (error) {
            console.log(error)
            toast(error, {
                type: "error",
                onOpen: () => dispatch(clearAuthError)
            })
            return
        }
    }, [error, isAuthenticated, navigate, dispatch])


    return (
        <div className="min-h-screen text-slate-100 flex items-center justify-center p-4 sm:p-6 selection:bg-indigo-500 selection:text-white">
            <div className="w-full max-w-md">
                <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 backdrop-blur-md shadow-2xl">
                    <div className="mb-6 text-center">
                        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-2">
                            Create Account
                        </h1>
                        <p className="text-sm text-slate-400">
                            Join us today by filling out your details below
                        </p>
                    </div>

                    <form onSubmit={submitHandler} className="space-y-5" encType="multipart/form-data">
                        <div>
                            <label
                                htmlFor="name_field"
                                className="block text-sm font-medium text-slate-300 mb-2"
                            >
                                Full Name
                            </label>
                            <input
                                name="name"
                                onChange={onChange}
                                value={userData.name}
                                type="text"
                                id="name_field"
                                placeholder="John Doe"
                                className="w-full bg-slate-950/80 border border-slate-800 rounded-lg px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500/50 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                                required
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="email_field"
                                className="block text-sm font-medium text-slate-300 mb-2"
                            >
                                Email Address
                            </label>
                            <input
                                name="email"
                                onChange={onChange}
                                value={userData.email}
                                type="email"
                                id="email_field"
                                placeholder="name@example.com"
                                className="w-full bg-slate-950/80 border border-slate-800 rounded-lg px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500/50 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                                required
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="password_field"
                                className="block text-sm font-medium text-slate-300 mb-2"
                            >
                                Password
                            </label>
                            <input
                                name="password"
                                onChange={onChange}
                                value={userData.password}
                                type="password"
                                id="password_field"
                                placeholder="••••••••"
                                className="w-full bg-slate-950/80 border border-slate-800 rounded-lg px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500/50 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                                required
                            />
                        </div>

                        <div className="pt-2">
                            <label className="block text-sm font-medium text-slate-300 mb-2">
                                Profile Avatar
                            </label>
                            <div className="flex items-center gap-4 bg-slate-950/40 p-3 rounded-lg border border-slate-800/80">
                                <div className="relative flex-shrink-0">
                                    <img
                                        src={avatarPreview}
                                        className="w-14 h-14 rounded-full object-cover border-2 border-indigo-500/50 shadow-md"
                                        alt="Avatar Preview"
                                    />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <input
                                        name="avatar"
                                        onChange={onChange}
                                        id="formFileSm"
                                        type="file"
                                        accept="image/*"
                                        className="block w-full text-xs text-slate-400 file:mr-3 file:py-2 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-slate-800 file:text-indigo-300 hover:file:bg-slate-700 file:cursor-pointer cursor-pointer"
                                    />
                                </div>
                            </div>
                        </div>

                        <button
                            disabled={loading}
                            id="register_button"
                            type="submit"
                            className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed text-white font-medium text-sm rounded-lg shadow-lg shadow-indigo-600/20 transition-all duration-200 mt-2"
                        >
                            {loading ? "REGISTERING..." : "REGISTER"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    )
}



