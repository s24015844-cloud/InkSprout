import React from "react";
import ReactPaginate from "react-paginate";

const ReactPaginateCom = ReactPaginate.default || ReactPaginate;


export default function Pagination({totalPages, setCurrentPageNo, currentPage}) {
    return (<div className="flex justify-content-center">
        {totalPages > 1 && (<div className="flex justify-center pt-6">
            <ReactPaginateCom
                pageCount={totalPages}
                onPageChange={setCurrentPageNo}
                forcePage={currentPage - 1}
                containerClassName="flex items-center gap-2 bg-slate-900/80 border border-slate-800 p-2 rounded-xl"
                pageClassName="rounded-lg overflow-hidden"
                pageLinkClassName="px-3.5 py-2 text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 block transition-colors cursor-pointer"
                activeClassName="!bg-indigo-600 text-white rounded-lg"
                activeLinkClassName="!text-white"
                previousClassName="rounded-lg overflow-hidden"
                previousLinkClassName="px-3 py-2 text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 block transition-colors cursor-pointer"
                nextClassName="rounded-lg overflow-hidden"
                nextLinkClassName="px-3 py-2 text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 block transition-colors cursor-pointer"
                disabledClassName="opacity-40 pointer-events-none"
                previousLabel="&laquo;"
                nextLabel="&raquo;"
            />
        </div>)}
    </div>)
}