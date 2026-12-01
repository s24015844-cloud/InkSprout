import React from "react";

export default function NotesSection() {


    const NOTES = [
        {
            book: "A Quiet Orbit",
            by: "Hana, science shelf",
            text: "Explains gravity waves with a kitchen-table patience. I've sold more copies of this than any other title this year."
        },
        {
            book: "The Weight of Rivers",
            by: "Marcus, fiction shelf",
            text: "A slow book that pays off. Customers come back a week later asking for everything else the author wrote."
        },
        {
            book: "Pip and the Paper Moon",
            by: "Dee, children's corner",
            text: "Bedtime-length chapters and pictures that hold a four-year-old's attention. Reliable every time."
        }
    ];


    return (<div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="font-serif text-3xl font-bold text-indigo-400">What our booksellers are handing
            out</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
            {NOTES.map((n) => (
                <figure key={n.book}
                        className="flex flex-col rounded-2xl border border-slate-800 bg-slate-950 p-6">
                    <blockquote className="flex-1 leading-relaxed text-slate-400">{n.text}</blockquote>
                    <figcaption className="mt-5 border-t border-slate-800 pt-4">
                        <p className="font-serif font-semibold text-slate-300">{n.book}</p>
                        <p className="text-sm text-slate-500">{n.by}</p>
                    </figcaption>
                </figure>
            ))}
        </div>
    </div>)
}