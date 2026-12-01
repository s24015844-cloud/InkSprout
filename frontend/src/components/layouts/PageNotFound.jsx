import {Fragment} from "react";
import MetaData from "./MetaData.jsx";
import {Link} from "react-router-dom";

export default function PageNotFound() {
    return (
        <Fragment>
            <MetaData title="Page Not Found"/>
            <div
                className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4 sm:p-6 lg:p-10 selection:bg-indigo-500 selection:text-white">
                <div className="max-w-2xl w-full text-center space-y-8">

                    {/* Visual 404 Illustration & Badge */}
                    <div className="relative flex justify-center items-center">
                        {/* Glowing background aura */}
                        <div className="absolute w-64 h-64 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none"/>

                        <div className="relative space-y-2">
                            <span
                                className="text-8xl sm:text-9xl font-extrabold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 animate-pulse">
                                404
                            </span>
                            <div className="flex justify-center">
                                <span
                                    className="px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                                    Page Not Found
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Content Message */}
                    <div className="space-y-3 max-w-md mx-auto">
                        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-400">
                            Lost in the Void?
                        </h1>
                        <p className="text-sm text-slate-400 leading-relaxed">
                            The page you are looking for might have been removed, had its name changed, or is
                            temporarily unavailable.
                        </p>
                    </div>

                    {/* Navigation CTA Buttons */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                        <Link
                            to="/"
                            className="w-full sm:w-auto px-6 py-3 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white font-medium text-sm rounded-xl shadow-lg shadow-indigo-600/25 transition-all duration-200 flex items-center justify-center gap-2"
                        >
                            <i className="fa fa-home text-sm" aria-hidden="true"/>
                            <span>Back to Home</span>
                        </Link>

                        <button
                            onClick={() => window.history.back()}
                            className="w-full sm:w-auto px-6 py-3 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white font-medium text-sm rounded-xl border border-slate-800 transition-all duration-200 flex items-center justify-center gap-2"
                        >
                            <i className="fa fa-arrow-left text-sm" aria-hidden="true"/>
                            <span>Previous Page</span>
                        </button>
                    </div>
                </div>
            </div>
        </Fragment>
    )
}