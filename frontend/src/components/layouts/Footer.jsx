import React from "react";
import {Link} from "react-router-dom";

export default function Footer() {

    return (<footer className="border-t border-slate-800 bg-slate-950">
            <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4 lg:px-8">
                <div className="md:col-span-1">
                    <p className="font-serif text-2xl font-bold text-indigo-300">InkSprout</p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-500">An independent bookshop for readers who
                        like a recommendation with a real reason behind it.</p>
                </div>
                {[{h: "Shop", l: ["Bestsellers", "New arrivals", "Children's books", "Gift cards"]}, {
                    h: "Help",
                    l: ["Delivery", "Returns", "Track an order", "Contact us"]
                }, {h: "Company", l: ["Our story", "Events", "Wholesale", "Careers"]},].map((col) => (<div key={col.h}>
                        <p className="font-semibold text-slate-400">{col.h}</p>
                        <ul className="mt-3 space-y-2 text-sm">
                            {col.l.map((x) => (<li key={x}><p
                                    className={`text-slate-500 hover:text-indigo-300`}>{x}</p></li>))}
                        </ul>
                    </div>))}
            </div>
            <div className="flex items-center space-x-2 border-t border-slate-800 px-4 py-4 text-center justify-center">
                <span
                    className="text-lg font-bold bg-linear-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
                    InkSprout
                </span>
                <span className="text-slate-600">•</span>
                <p className="text-sm text-slate-400">
                    © {new Date().getFullYear()} All rights reserved.
                </p>
            </div>
        </footer>)

}