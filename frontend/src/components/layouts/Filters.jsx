import Slider from "@mui/material/Slider";
import React from "react";


export default function Filters() {
    return (
        <div className="lg:col-span-1 space-y-6">
            <div
                className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-md shadow-xl sticky top-6 space-y-6">

                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
                        <i className="fa fa-filter text-indigo-400"/> Filters
                    </h3>
                    {(category || rating || price[0] !== 0 || price[1] !== 1000) && (
                        <button
                            onClick={() => {
                                setCategory(null);
                                setRating(null);
                                setPrice([0, 1000]);
                                setPriceChanged([0, 1000]);
                            }}
                            className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors"
                        >
                            Reset
                        </button>
                    )}
                </div>

                {/* Price Filter */}
                <div onMouseUp={() => setPriceChanged(price)} className="space-y-3">
                    <div className="flex justify-between items-center text-xs font-semibold text-slate-400">
                        <span>Price Range</span>
                        <span className="text-indigo-400 font-medium">
                            ${price[0]} - ${price[1]}
                        </span>
                    </div>
                    <div className="px-2">
                        <Slider
                            value={price}
                            onChange={(event, newValue) => setPrice(newValue)}
                            valueLabelDisplay="auto"
                            valueLabelFormat={(value) => `$${value}`}
                            min={0}
                            max={1000}
                            step={5}
                            sx={{
                                color: '#6366f1',
                                '& .MuiSlider-thumb': {
                                    backgroundColor: '#818cf8',
                                    '&:hover, &.Mui-focusVisible': {
                                        boxShadow: '0 0 0 8px rgba(99, 102, 241, 0.16)',
                                    },
                                },
                                '& .MuiSlider-rail': {
                                    backgroundColor: '#1e293b',
                                },
                            }}
                        />
                    </div>
                </div>

                <hr className="border-slate-800"/>

                {/* Category Filter */}
                <div className="space-y-3">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Categories
                    </h4>
                    <ul className="space-y-1 max-h-56 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-slate-800">
                        {categories.map((cat) => {
                            const isActive = category === cat;
                            return (
                                <li
                                    key={cat}
                                    onClick={() => setCategory(isActive ? null : cat)}
                                    className={`text-xs px-3 py-2 rounded-lg cursor-pointer transition-all duration-150 flex items-center justify-between ${
                                        isActive
                                            ? "bg-indigo-600/20 text-indigo-300 font-semibold border border-indigo-500/30"
                                            : "text-slate-400 hover:bg-slate-800/60 hover:text-slate-200"
                                    }`}
                                >
                                    <span>{cat}</span>
                                    {isActive && <i className="fa fa-check text-indigo-400 text-xs"/>}
                                </li>
                            );
                        })}
                    </ul>
                </div>

                <hr className="border-slate-800"/>

                {/* Rating Filter */}
                <div className="space-y-3">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Minimum Rating
                    </h4>
                    <div className="space-y-1">
                        {[5, 4, 3, 2, 1].map((star) => {
                            const isActive = rating === star;
                            return (
                                <div
                                    key={star}
                                    onClick={() => setRating(isActive ? null : star)}
                                    className={`px-3 py-2 rounded-lg cursor-pointer transition-all duration-150 flex items-center justify-between ${
                                        isActive
                                            ? "bg-indigo-600/20 border border-indigo-500/30"
                                            : "hover:bg-slate-800/60"
                                    }`}
                                >
                                    <div className="flex items-center gap-1 text-amber-400 text-xs">
                                        {[...Array(5)].map((_, i) => (
                                            <i
                                                key={i}
                                                className={`fa ${
                                                    i < star
                                                        ? "fa-star"
                                                        : "fa-star-o text-slate-600"
                                                }`}
                                            />
                                        ))}
                                        <span className="ml-2 text-xs text-slate-400">
                                            & Up
                                        </span>
                                    </div>
                                    {isActive && <i className="fa fa-check text-indigo-400 text-xs"/>}
                                </div>
                            );
                        })}
                    </div>
                </div>

            </div>
        </div>
    )
}