import React, {useEffect, useState} from "react";
import {useLocation, useNavigate} from "react-router-dom";
import SearchIcon from '@mui/icons-material/Search';

export default function Search() {
    const location = useLocation();
    const navigate = useNavigate();
    const [keyword, setKeyword] = useState("");
    const searchHandler = (e) => {
        e.preventDefault();
        if (keyword.trim()) {
            navigate(`/search/${keyword}`);
        }
    }

    useEffect(() => {
        if (location.pathname === "/") {
            setKeyword("");
        }
    }, [location]);
    return (
        <form onSubmit={searchHandler} className="relative ml-auto hidden w-full max-w-xs md:block">
            <button type="submit" className="pointer-events-none absolute left-3 top-2/5 h-4 w-4 -translate-y-1/2 text-slate-500">
                <SearchIcon className="text-2xl!" />
            </button>
            <input
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                type="search"
                aria-label="Search books"
                className="w-full rounded-full border border-slate-800 bg-slate-900 py-2 pl-10 pr-4 text-sm text-slate-400 placeholder:text-slate-500 focus:outline-nonew-full focus:outline-none"
                placeholder="Search titles or authors ..."
            />
        </form>

    )
}