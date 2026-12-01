import {RotatingLines} from "react-loader-spinner";
import React from "react";

export default function Loader() {
   return (
       <div
           className="fixed inset-0 z-50 flex flex-col items-center justify-center transition-opacity duration-300 ease-in-out">
          <div
              className="flex flex-col items-center justify-center space-y-4 p-6 rounded-2xl">
             <RotatingLines
                 visible={true}
                 height="80"
                 width="80"
                 color="#6366f1"
                 strokeColor="#6366f1"
                 strokeWidth="4"
                 animationDuration="0.75"
                 ariaLabel="rotating-lines-loading"
             />
             {/*<p className="text-xs font-semibold tracking-wider text-slate-400 uppercase animate-pulse">*/}
             {/*   Fetching Books...*/}
             {/*</p>*/}
          </div>
       </div>
   )
}