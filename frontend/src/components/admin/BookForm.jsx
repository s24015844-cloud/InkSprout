import {useEffect, useRef, useState} from "react";
import {useDispatch, useSelector} from "react-redux";
import {useNavigate, useParams} from "react-router-dom";
import {toast} from "react-toastify";
import {ExpandMore} from "@mui/icons-material";
import Sidebar from "./Sidebar";
import {createNewBook, getBook, updateBook} from "../../actions/bookActions";
import {clearBookCreated, clearBookUpdated, clearError} from "../../slices/bookSlice";
import {CATEGORIES} from "../Home.jsx";

const INITIAL_FORM = {
    title: "", author: "", category: "", description: "",
    isbn: "", price: "", stock: "", pages: "", language: "", publisher: "",
};

const INPUT_CLASS =
    "w-full bg-slate-950/80 border border-slate-800 rounded-lg px-4 py-2.5 text-sm text-slate-400 placeholder-slate-500/50 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none";

/* ---------- Reusable field ---------- */
function Field({label, id, prefix, as: Tag = "input", ...props}) {
    return (
        <div>
            <label htmlFor={id} className="block text-sm font-medium text-slate-300 mb-2">
                {label}
            </label>
            <div className="relative">
                {prefix && (
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400 text-sm">
                        {prefix}
                    </span>
                )}
                <Tag id={id} required className={`${INPUT_CLASS} ${prefix ? "pl-8" : ""}`} {...props} />
            </div>
        </div>
    );
}

/* ---------- Category dropdown ---------- */
function CategoryDropdown({value, onChange}) {
    const [isOpen, setIsOpen] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        const handler = (e) => {
            if (ref.current && !ref.current.contains(e.target)) setIsOpen(false);
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    return (
        <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Category</label>
            <div className="relative" ref={ref}>
                <button
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    className="w-full flex justify-between items-center bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-sm text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                >
                    <span>{value || "Choose a category..."}</span>
                    <span className={`absolute top-1/4 right-3 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}>
                        <ExpandMore/>
                    </span>
                </button>

                {isOpen && (
                    <ul className="absolute z-10 w-fit right-0 bg-slate-950 border border-slate-700 rounded-lg shadow-xl p-2 overflow-hidden">
                        {CATEGORIES.filter((cat) => cat !== "All").map((cat) => (
                            <li
                                key={cat}
                                onClick={() => {
                                    onChange(cat);
                                    setIsOpen(false);
                                }}
                                className="cursor-pointer px-3 py-1 m-1 rounded-lg text-sm text-slate-400 hover:bg-indigo-600 transition-colors"
                            >
                                {cat}
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
}

/* ---------- Main component ---------- */
export default function BookForm() {
    const {id: bookId} = useParams();
    const isEditMode = Boolean(bookId);

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const {loading, error, isBookCreated, isBookUpdated, book} = useSelector((state) => state.bookState);

    const [form, setForm] = useState(INITIAL_FORM);

    // Unified image state: holds objects with { type: "existing" | "new", url: string, file?: File }
    const [imageItems, setImageItems] = useState([]);

    const handleChange = (e) => setForm((prev) => ({...prev, [e.target.name]: e.target.value}));

    const onImagesChange = (e) => {
        Array.from(e.target.files).forEach((file) => {
            const reader = new FileReader();
            reader.onload = () => {
                if (reader.readyState === 2) {
                    setImageItems((prev) => [
                        ...prev,
                        { type: "new", url: reader.result, file: file }
                    ]);
                }
            };
            reader.readAsDataURL(file);
        });
    };

    const clearImagesHandler = () => {
        setImageItems([]);
    };

    const removeImageHandler = (indexToRemove) => {
        setImageItems((prev) => prev.filter((_, i) => i !== indexToRemove));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData();
        Object.entries(form).forEach(([key, value]) => formData.set(key, value));

        // Separate existing images to keep vs new files to upload
        imageItems.forEach((item) => {
            if (item.type === "existing") {
                formData.append("existingImages", item.url);
            } else if (item.type === "new") {
                formData.append("images", item.file);
            }
        });

        dispatch(isEditMode ? updateBook(bookId, formData) : createNewBook(formData));
    };

    // Success / error handling + (edit mode) fetch the book
    useEffect(() => {
        const done = isEditMode ? isBookUpdated : isBookCreated;

        if (done) {
            toast(`Book ${isEditMode ? "Updated" : "Created"} Successfully`, {
                type: "success",
                onOpen: () => dispatch(isEditMode ? clearBookUpdated() : clearBookCreated()),
            });
            if (!isEditMode) navigate("/admin/books");
            return;
        }
        if (error) {
            toast(error, {type: "error", onOpen: () => dispatch(clearError())});
            return;
        }
        if (isEditMode) dispatch(getBook(bookId));
    }, [isBookCreated, isBookUpdated, error, navigate]);

    // Edit mode: fill the form with the fetched book
    useEffect(() => {
        if (isEditMode && book?._id) {
            const {title, author, category, description, isbn, price, stock, pages, language, publisher} = book;
            setForm({title, author, category, description, isbn, price, stock, pages, language, publisher});

            if (book.images && book.images.length > 0) {
                setImageItems(book.images.map((img) => ({ type: "existing", url: img.image })));
            }
        }
    }, [book]);

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col md:flex-row selection:bg-indigo-500 selection:text-white">
            <aside className="w-full md:w-64 shrink-0 bg-slate-900/60 border-r border-slate-800/80 backdrop-blur-md">
                <Sidebar/>
            </aside>

            <main className="flex-1 p-4 sm:p-6 lg:p-10 max-w-5xl mx-auto w-full">
                <div className="mb-8 border-b border-slate-800 pb-4">
                    <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-indigo-400">
                        {isEditMode ? "Edit Book" : "Create New Book"}
                    </h1>
                    <p className="text-sm text-slate-400 mt-1">
                        {isEditMode
                            ? "Update existing inventory details, pricing, and images"
                            : "Add a new item to your storefront catalog"}
                    </p>
                </div>

                <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 backdrop-blur-md shadow-2xl">
                    <form encType="multipart/form-data" onSubmit={handleSubmit} className="space-y-6">

                        <Field label="Book Title" id="name_field" name="title" type="text"
                               placeholder="e.g. The Invisible Forest" value={form.title} onChange={handleChange}/>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <CategoryDropdown
                                value={form.category}
                                onChange={(category) => setForm((prev) => ({...prev, category}))}
                            />
                            <Field label="Author Name" id="author_field" name="author" type="text"
                                   placeholder="Marisol Ortega" value={form.author} onChange={handleChange}/>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <Field label="Price ($)" id="price_field" name="price" type="number" prefix="$"
                                   step="0.01" placeholder="23.50" value={form.price} onChange={handleChange}/>
                            <Field label="Stock Quantity" id="stock_field" name="stock" type="number"
                                   min="0" placeholder="12" value={form.stock} onChange={handleChange}/>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <Field label="Pages" id="page_field" name="pages" type="number"
                                   min="0" placeholder="295" value={form.pages} onChange={handleChange}/>
                            <Field label="ISBN Number" id="isbn_field" name="isbn" type="number"
                                   min="0" placeholder="9782126686925" value={form.isbn} onChange={handleChange}/>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <Field label="Publisher" id="publisher_field" name="publisher" type="text"
                                   placeholder="Northgate Books" value={form.publisher} onChange={handleChange}/>
                            <Field label="Language" id="language_field" name="language" type="text"
                                   placeholder="English" value={form.language} onChange={handleChange}/>
                        </div>

                        <Field as="textarea" label="Book Description" id="description_field" name="description"
                               rows="5" placeholder="Provide comprehensive details about the book..."
                               value={form.description} onChange={handleChange}/>

                        {/* Images Section */}
                        <div>
                            <div className="flex items-center justify-between mb-2">
                                <label htmlFor="customFile" className="block text-sm font-medium text-slate-300">
                                    Book Images
                                </label>
                                {imageItems.length > 0 && (
                                    <button
                                        type="button"
                                        onClick={clearImagesHandler}
                                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-400 hover:text-rose-300 transition-colors"
                                    >
                                        <i className="fa fa-trash text-xs"/>
                                        <span>Clear All Images</span>
                                    </button>
                                )}
                            </div>

                            <input
                                onChange={onImagesChange}
                                type="file"
                                name="book_images"
                                id="customFile"
                                multiple
                                className="block w-full text-sm text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-slate-800 file:text-slate-200 hover:file:bg-slate-700 bg-slate-950/80 border border-slate-800 rounded-lg cursor-pointer transition-all"
                            />

                            {imageItems.length > 0 && (
                                <div className="mt-4 flex flex-wrap gap-3 p-3 bg-slate-950/40 border border-slate-800/80 rounded-xl">
                                    {imageItems.map((item, index) => (
                                        <div
                                            key={index}
                                            className="relative group w-20 h-20 rounded-lg overflow-hidden border border-slate-800 bg-slate-900"
                                        >
                                            <img
                                                src={item.url}
                                                alt={`Book Preview ${index + 1}`}
                                                className="w-full h-full object-cover transition-transform group-hover:scale-105"
                                            />

                                            {/* Overlay with Cross Icon Centered */}
                                            <button
                                                type="button"
                                                onClick={() => removeImageHandler(index)}
                                                className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity text-rose-400 hover:text-rose-300"
                                                title="Remove image"
                                            >
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    className="w-6 h-6 drop-shadow"
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                    stroke="currentColor"
                                                    strokeWidth="2.5"
                                                >
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                                </svg>
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="pt-4 border-t border-slate-800">
                            <button
                                disabled={loading}
                                id="create_button"
                                type="submit"
                                className="w-full py-3.5 px-4 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium text-sm rounded-lg shadow-lg shadow-indigo-600/20 transition-all duration-200 uppercase tracking-wide"
                            >
                                {loading
                                    ? (isEditMode ? "Updating..." : "Creating...")
                                    : (isEditMode ? "Update Book" : "Create Book")}
                            </button>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    );
}