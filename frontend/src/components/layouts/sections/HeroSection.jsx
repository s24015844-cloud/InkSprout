import { Link } from "react-router-dom";
import React from "react";
import { HashLink } from "react-router-hash-link";

export default function HeroSection({ sampleBooks }) {
    return (
        <>
            {/* Inline styles for ambient floating animation */}
            <style>{`
        @keyframes float-slow {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-30px, 40px) scale(1.15); }
        }
        @keyframes float-reverse {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(40px, -30px) scale(1.1); }
        }
        .animate-ambient-1 {
          animation: float-slow 12s ease-in-out infinite;
        }
        .animate-ambient-2 {
          animation: float-reverse 15s ease-in-out infinite;
        }
      `}</style>

            {/* Dynamic Animated Ambient Background Lights */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
                {/* Upper-right indigo glow */}
                <div className="animate-ambient-1 absolute -right-20 -top-20 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl sm:h-[28rem] sm:w-[28rem]" />

                {/* Lower-left violet glow */}
                <div className="animate-ambient-2 absolute -left-20 top-1/3 h-80 w-80 rounded-full bg-purple-500/15 blur-3xl sm:h-[24rem] sm:w-[24rem]" />

                {/* Center subtle fill glow */}
                <div className="animate-ambient-1 absolute left-1/3 top-1/4 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />
            </div>

            <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pt-14 pb-7 sm:px-6 md:pt-20 lg:grid-cols-2 lg:px-8 lg:pt-28">
                <div>
                    <h1 className="font-serif text-4xl font-bold leading-[1.1] tracking-tight text-indigo-400 sm:text-5xl lg:text-6xl">
                        Books worth staying up for.
                    </h1>
                    <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-400/70">
                        Independent bookshop, chosen by people who read. Thousands of titles, wrapped by hand
                        and at your door in two days.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-3">
                        <HashLink
                            smooth
                            to="#shop"
                            className="rounded-full bg-indigo-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-indigo-300"
                        >
                            Shop bestsellers
                        </HashLink>
                        <HashLink
                            smooth
                            to="#new-arrivals"
                            className="rounded-full border border-slate-700 px-6 py-3 font-semibold text-slate-100 transition hover:border-slate-500 hover:bg-slate-900"
                        >
                            See new arrivals
                        </HashLink>
                    </div>
                    <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4 text-sm">
                        <div>
                            <dt className="text-slate-500">Titles in stock</dt>
                            <dd className="text-xl font-semibold text-slate-300">48,000</dd>
                        </div>
                        <div>
                            <dt className="text-slate-500">Reader rating</dt>
                            <dd className="text-xl font-semibold text-slate-300">4.8 / 5</dd>
                        </div>
                        <div>
                            <dt className="text-slate-500">Returns</dt>
                            <dd className="text-xl font-semibold text-slate-300">30 days</dd>
                        </div>
                    </dl>
                </div>

                {/* Stacked covers */}
                <div className="relative mx-auto h-95 w-full max-w-md sm:h-115">
                    <div className="absolute left-0 top-12 z-0 w-36 -rotate-6 transition-transform duration-300 hover:-rotate-2 sm:w-44">
                        <Link to={`/book/${sampleBooks?.[0]?._id}`}>
                            <img src={sampleBooks?.[0]?.images?.[0]?.image} alt={sampleBooks?.[0]?.title} />
                        </Link>
                    </div>
                    <div className="absolute left-1/2 top-0 z-10 w-40 -translate-x-1/2 transition-transform duration-300 hover:-translate-y-2 sm:w-52">
                        <Link to={`/book/${sampleBooks?.[1]?._id}`}>
                            <img src={sampleBooks?.[1]?.images?.[0]?.image} alt={sampleBooks?.[1]?.title} />
                        </Link>
                    </div>
                    <div className="absolute right-0 top-16 z-0 w-36 rotate-6 transition-transform duration-300 hover:rotate-2 sm:w-44">
                        <Link to={`/book/${sampleBooks?.[2]?._id}`}>
                            <img src={sampleBooks?.[2]?.images?.[0]?.image} alt={sampleBooks?.[2]?.title} />
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
}