import {useSelector} from "react-redux";
import {Link} from "react-router-dom";

export default function Profile() {

    const {user} = useSelector(state => state.authState);


    return (
        <div
            className="min-h-screen text-slate-100 flex items-center justify-center p-4 sm:p-6 selection:bg-indigo-500 selection:text-white">
            <div className="w-full max-w-2xl">
                <div
                    className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 backdrop-blur-md shadow-2xl">
                    <div className="mb-8 border-b border-slate-800 pb-4">
                        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-indigo-400">
                            User Profile
                        </h1>
                        <p className="text-sm text-slate-500 mt-1">
                            Manage your personal details and account settings
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                        {/* Avatar & Edit Section */}
                        <div
                            className="md:col-span-5 flex flex-col items-center justify-center p-6 bg-slate-950/40 border border-slate-800/80 rounded-xl">
                            <figure className="relative mb-4">
                                <img
                                    className="w-32 h-32 rounded-full object-cover border-4 border-indigo-500/30 shadow-lg"
                                    src={user.avatar || '/images/default_avatar.jpg'}
                                    alt="Profile Picture"
                                />
                            </figure>
                            <Link
                                to={'/myprofile/update'}
                                id="edit_profile"
                                className="w-full text-center py-2 px-4 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white font-medium text-sm rounded-lg shadow-md shadow-indigo-600/20 transition-all duration-200"
                            >
                                Edit Profile
                            </Link>
                        </div>

                        {/* Info Section */}
                        <div className="md:col-span-7 space-y-5">
                            <div>
                                <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                                    Full Name
                                </h4>
                                <p className="text-base font-medium text-slate-400 bg-slate-950/60 border border-slate-800/80 px-3.5 py-2 rounded-lg">
                                    {user.name}
                                </p>
                            </div>

                            <div>
                                <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                                    Email Address
                                </h4>
                                <p className="text-base font-medium text-slate-400 bg-slate-950/60 border border-slate-800/80 px-3.5 py-2 rounded-lg">
                                    {user.email}
                                </p>
                            </div>

                            <div>
                                <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                                    Joined On
                                </h4>
                                <p className="text-base font-medium text-slate-400 bg-slate-950/60 border border-slate-800/80 px-3.5 py-2 rounded-lg">
                                    {String(user.createdAt).substring(0, 10)}
                                </p>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-3 pt-2">
                                <Link
                                    to={'/orders'}
                                    className="flex-1 text-center py-2.5 px-4 bg-slate-800 hover:bg-slate-700 border border-slate-700/80 text-slate-200 font-medium text-sm rounded-lg transition-colors"
                                >
                                    My Orders
                                </Link>

                                <Link
                                    to={'/myprofile/update/password'}
                                    className="flex-1 text-center py-2.5 px-4 bg-slate-800 hover:bg-slate-700 border border-slate-700/80 text-slate-200 font-medium text-sm rounded-lg transition-colors"
                                >
                                    Update Password
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )

}