import React, {Fragment, useEffect, useMemo, useState} from "react";
import {createReview, getBook} from "../../actions/bookActions";
import {useDispatch, useSelector} from "react-redux";
import {useParams} from "react-router-dom";
import Loader from "../layouts/Loader";
import MetaData from "../layouts/MetaData";
import {addCartItem} from "../../actions/cartActions";
import {Modal} from "react-bootstrap";
import {toast} from "react-toastify";
import {clearError, clearBook, clearReviewSubmited} from '../../slices/bookSlice'
import BookReview from '../book/BookReview'
import {Close, Star} from '@mui/icons-material';
import {decreaseCartItemQty, increaseCartItemQty} from "../../slices/cartSlice";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Rating from '@mui/material/Rating';
import {Swiper, SwiperSlide} from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import {Autoplay, Pagination, Navigation} from 'swiper/modules';

export default function BookDetail() {
    const {book = {}, loading, isReviewSubmitted, error} = useSelector(state => state.bookState);
    const {user} = useSelector(state => state.authState);
    const dispatch = useDispatch();
    const {id} = useParams();
    const {items = []} = useSelector(state => state.cartState);

    // Memoize item from cart to prevent unnecessary recalculations on unrelated re-renders
    const itemExistingInCart = useMemo(() => {
        return items.find(item => item.book === id);
    }, [items, id]);

    // Check if the current user has already reviewed this book
    const existingReview = useMemo(() => {
        if (!book.reviews || !user) return null;
        return book.reviews.find(review => review.user && review.user._id === user._id);
    }, [book.reviews, user]);

    //  Separate local state for books NOT YET in the cart
    const [localQuantity, setLocalQuantity] = useState(1);

    //  Derived current quantity using useMemo:
    // If item exists in cart, use cart quantity; otherwise, use local quantity.
    const currentQuantity = useMemo(() => {
        return itemExistingInCart ? itemExistingInCart.quantity : localQuantity;
    }, [itemExistingInCart, localQuantity]);


    useEffect(() => {
        if (isReviewSubmitted) {
            handleClose();
            toast('Review Submitted Successfully', {
                type: 'success', onOpen: () => dispatch(clearReviewSubmited()),
                autoClose: 900,
            });
        }

        if (error) {
            toast(error, {
                type: 'error', onOpen: () => dispatch(clearError())
            });
        }

        if (!book._id || isReviewSubmitted) {
            dispatch(getBook(id));
        }

        return () => {
            dispatch(clearBook());
        };
    }, [dispatch, id, isReviewSubmitted, error]);


    // Quantity Handlers
    function increaseQty() {
        if (book.stock === 0 || currentQuantity >= book.stock) return;

        if (itemExistingInCart) {
            dispatch(increaseCartItemQty(itemExistingInCart.book));
        } else {
            setLocalQuantity(prev => prev + 1);
        }
    }

    function decreaseQty() {
        if (currentQuantity <= 1) return;

        if (itemExistingInCart) {
            dispatch(decreaseCartItemQty(itemExistingInCart.book));
        } else {
            setLocalQuantity(prev => prev - 1);
        }
    }

    // UI State
    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
    const [comment, setComment] = useState('');

    const reviewHandler = () => {
        const formData = new FormData();
        formData.append('rating', rating);
        formData.append('comment', comment);
        formData.append('bookId', id);
        dispatch(createReview(formData));
    };


    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(book._id);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error("Failed to copy ID: ", err);
        }
    };

    useEffect(() => {
        if (existingReview) {
            setRating(Number(existingReview.rating) || 0);
            setComment(existingReview.comment || '');
        }
    }, [existingReview, show]);

    const settings = {
        dots: true, infinite: true, speed: 500, slidesToShow: 1, slidesToScroll: 1
    };
    const labels = new Map([[0.5, 'Useless'], [1, 'Useless+'], [1.5, 'Poor'], [2, 'Poor+'], [2.5, 'Ok'], [3, 'Ok+'], [3.5, 'Good'], [4, 'Good+'], [4.5, 'Excellent'], [5, 'Excellent+'],]);

    function getLabelText(value) {
        const label = labels.get(value) ?? '';
        return `${value} Star${value !== 1 ? 's' : ''}, ${label}`;
    }


    const [rating, setRating] = React.useState(2);
    const [hoverRating, setHoverRating] = React.useState(-1);


    return (<Fragment>
            {loading && <Loader/>}
            <div
                className="min-h-screen  text-slate-100 selection:bg-indigo-500 selection:text-white flex flex-col justify-between">
                <MetaData title={book.title}/>
                <div className="container mx-auto px-4 py-8 grow flex flex-col justify-center">
                    <div
                        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 backdrop-blur-md shadow-2xl">

                        {/* Book Images */}
                        <div
                            className="slider-container bg-slate-950  h-full lg:col-span-6 rounded-xl p-4 border border-slate-800/80 flex flex-col justify-center items-center">
                            <div className="w-full">
                                <Swiper
                                    spaceBetween={30}
                                    style={{
                                        '--swiper-navigation-color': '#1e293b',
                                        '--swiper-pagination-color': '#1e293b',
                                    }}
                                    loop={true}
                                    centeredSlides={true}
                                    autoplay={{
                                        delay: 2500,
                                        disableOnInteraction: false,
                                    }}
                                    pagination={{
                                        clickable: true,
                                    }}
                                    navigation={true}
                                    modules={[Autoplay, Pagination, Navigation]}
                                    className="mySwiper"
                                >
                                    {book.images && book.images.map((image) => (
                                        <SwiperSlide key={image._id}>
                                            <img
                                                src={image.image}
                                                alt={book.title}
                                                className="w-full max-h-100 object-contain mx-auto"
                                            />
                                        </SwiperSlide>))}

                                </Swiper>

                            </div>
                        </div>


                        {/* Book Details */}
                        <div className="lg:col-span-6 flex flex-col space-y-5">
                            <div>
                                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-300 mb-5">
                                    {book.title}
                                </h1>
                                <p className="text-xs text-slate-400 font-mono"
                                   onClick={handleCopy}>
                                    Book ID: <span
                                    className="cursor-pointer truncate rounded-md bg-slate-900/80! px-2.5 py-1 font-mono text-xs text-slate-400 ring-1 ring-slate-800">{book._id}</span>

                                    <span className="text-emerald-500">
                                        {`${copied ? ' copied!' : ''}`}
                                    </span>
                                </p>
                            </div>

                            <div className="h-px bg-slate-800 w-full"/>

                            {/* Ratings */}
                            <div className="flex items-center space-x-3">
                                <Rating
                                    name="half-rating-read"
                                    value={Number(book.ratings)}
                                    precision={0.1}
                                    readOnly
                                    className="text-xl!"
                                    emptyIcon={<Star
                                        className="text-slate-300/20! opacity-100!"
                                        fontSize="inherit"
                                    />}
                                />
                                <span
                                    className="text-sm font-semibold text-amber-400">{(Number(book.ratings) || 0).toFixed(1)}
                                </span>

                                <span className="text-sm font-medium text-slate-400 ml-10">
                                    ({book.numOfReviews || 'No'} Reviews)
                                </span>
                            </div>

                            <div className="h-px bg-slate-800 w-full"/>

                            {/* Price */}
                            <div className="text-3xl font-extrabold text-indigo-400">
                                ${book.price}
                            </div>

                            {/* Quantity & Add to Cart Controls */}
                            <div className="flex flex-wrap items-center gap-4">
                                <div
                                    className="inline-flex items-center border border-slate-700 rounded-lg bg-slate-950/80 overflow-hidden">
                                    <button
                                        type="button"
                                        className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700  text-slate-200 font-bold transition-colors disabled:opacity-50"
                                        onClick={decreaseQty}
                                    >
                                        -
                                    </button>
                                    <input
                                        type="number"
                                        className="count w-12 text-center bg-transparent text-white font-semibold focus:outline-none border-none p-0 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                                        value={currentQuantity}
                                        readOnly
                                    />
                                    <button
                                        type="button"
                                        className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold transition-colors disabled:opacity-50"
                                        onClick={increaseQty}
                                    >
                                        +
                                    </button>
                                </div>

                                <button
                                    disabled={book.stock <= 0 || itemExistingInCart}
                                    type="button"
                                    onClick={() => {
                                        dispatch(addCartItem(book._id, currentQuantity));
                                        toast.success('Cart Item Added Successfully', {
                                            autoClose: 900
                                        });
                                    }}
                                    className={`px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed text-white font-medium rounded-lg shadow-lg shadow-indigo-600/20 transition-all duration-200`}
                                >
                                    {itemExistingInCart ? 'Item Already Added to Cart' : 'Add to Cart'}
                                </button>
                            </div>

                            <div className="h-px bg-slate-800 w-full"/>

                            {/* Stock Status */}
                            <div className="text-sm font-medium">
                                Status:{" "}
                                <span
                                    className={`font-semibold px-2.5 py-1 rounded-md text-xs ${book.stock > 0 ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'}`}
                                >
                                    {book.stock > 0 ? `In Stock: ${book.stock}` : 'Out of Stock'}
                                </span>
                            </div>

                            {/* Description */}
                            <div>
                                <div className="flex items-center justify-between">
                                    <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-300 mb-2">
                                        Description
                                    </h4>
                                    <h4 className="text-sm font-semibold capitalize tracking-wider text-slate-300 mb-2 ">
                                        Author: <span className="text-indigo-400">{book.author}</span>
                                    </h4>
                                </div>
                                <p className="text-slate-400 text-sm leading-relaxed wrap-break-word overflow-hidden">
                                    {book.description}
                                </p>
                            </div>

                            {/* Seller Information */}
                            <p className="text-sm text-slate-400" id="book_seller">
                                Publisher: <strong
                                className="text-slate-200 font-semibold">{book.publisher}</strong>
                            </p>

                            {/* Review Action Button */}
                            <div>
                                {user ? (<button
                                    onClick={handleShow}
                                    className="px-5 py-2.5 border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium rounded-lg transition-colors text-sm"
                                >
                                    {existingReview ? 'Update Review' : 'Submit Your Review'}
                                </button>) : (<div
                                    className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-lg text-rose-400 text-sm font-medium">
                                    Login to post a review
                                </div>)}
                            </div>
                        </div>
                    </div>

                    {/* Reviews Section */}
                    {book.reviews && book.reviews.length > 0 && (<div
                        className="mt-8 bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 backdrop-blur-md shadow-2xl">
                        <BookReview reviews={book.reviews}/>
                    </div>)}
                </div>


                {/*/!* Review  *!/*/}
                {/*<div hidden={show} centered className="absolute w-2/3  dark-theme-modal p-0">*/}
                {/*    <div*/}
                {/*        className="bg-slate-900 text-slate-100 border border-slate-800 rounded-xl overflow-hidden shadow-2xl">*/}


                {/*        <div*/}
                {/*            className="flex justify-between items-center w-full border-b border-slate-800 bg-slate-900/50 p-4">*/}
                {/*            <Modal.Title className="text-lg font-bold text-white">*/}
                {/*                {existingReview ? 'Update Review' : 'Submit Review'}*/}
                {/*            </Modal.Title>*/}
                {/*            <button onClick={handleClose} className="text-slate-400 hover:text-white">*/}
                {/*                <Close/>*/}
                {/*            </button>*/}
                {/*        </div>*/}


                {/*        /!*Stars*!/*/}
                {/*        <div className="p-6 flex flex-col items-center">*/}
                {/*            <div className="flex relative items-center justify-center mb-6">*/}
                {/*                <Rating*/}
                {/*                    name="hover-feedback"*/}
                {/*                    value={rating}*/}
                {/*                    precision={0.5}*/}
                {/*                    getLabelText={getLabelText}*/}
                {/*                    onChange={(event, newValue) => {*/}
                {/*                        setRating(newValue);*/}
                {/*                    }}*/}
                {/*                    onChangeActive={(event, newHover) => {*/}
                {/*                        setHoverRating(newHover);*/}
                {/*                    }}*/}
                {/*                    emptyIcon={<Star className="text-slate-300/20!"/>}*/}
                {/*                />*/}
                {/*                {rating !== null && (<div className="absolute left-35">*/}
                {/*                    {labels.get(hoverRating !== -1 ? hoverRating : rating)}*/}
                {/*                </div>)}*/}
                {/*            </div>*/}
                {/*            <textarea*/}
                {/*                onChange={(e) => setComment(e.target.value)}*/}
                {/*                name="review"*/}
                {/*                placeholder="Write your review here..."*/}
                {/*                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-sm text-slate-200 focus:outline-none focus:border-indigo-500 min-h-[120px]"*/}
                {/*            />*/}

                {/*            <div className="w-full mt-4 flex justify-around">*/}
                {/*                <button*/}
                {/*                    disabled={loading}*/}
                {/*                    onClick={reviewHandler}*/}
                {/*                    className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-lg text-sm transition-colors shadow-md shadow-indigo-600/20"*/}
                {/*                >*/}
                {/*                    Submit*/}
                {/*                </button>*/}
                {/*            </div>*/}
                {/*        </div>*/}
                {/*    </div>*/}
                {/*</div>*/}

                {/* Review Modal */}
                {show && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4">
                        <div className="w-full max-w-4xl bg-slate-900 text-slate-100 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl transition-all">

                            {/* Header */}
                            <div className="flex justify-between items-center border-b border-slate-800 bg-slate-900/50 px-6 py-4">
                                <Modal.Title className="text-xl font-bold text-indigo-400">
                                    {existingReview ? 'Update Review' : 'Submit Review'}
                                </Modal.Title>
                                <button
                                    onClick={handleClose}
                                    className="text-slate-400 hover:text-white transition-colors p-1 rounded-lg hover:bg-slate-800"
                                >
                                    <Close />
                                </button>
                            </div>

                            {/* Body */}
                            <div className="p-6 flex flex-col items-center gap-6">

                                {/* Rating Stars & Label */}
                                <div className="flex items-center justify-center gap-4 w-full">
                                    <Rating
                                        name="hover-feedback"
                                        value={rating}
                                        precision={0.5}
                                        getLabelText={getLabelText}
                                        onChange={(event, newValue) => {
                                            setRating(newValue);
                                        }}
                                        onChangeActive={(event, newHover) => {
                                            setHoverRating(newHover);
                                        }}
                                        emptyIcon={<Star className="text-slate-700" />}
                                    />

                                    {(hoverRating !== -1 ? hoverRating : rating) !== null && (
                                        <span className="text-sm font-medium text-amber-400 min-w-[70px]">
                                            {labels[hoverRating !== -1 ? hoverRating : rating]}
                                        </span>
                                    )}
                                </div>

                                {/* Textarea Comment */}
                                <textarea
                                    value={comment}
                                    onChange={(e) => setComment(e.target.value)}
                                    name="review"
                                    placeholder="Write your review here..."
                                    className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl p-3.5 text-m text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all min-h-[120px] resize-none"
                                />

                                {/* Footer Actions */}
                                <div className="w-full flex justify-end gap-3 pt-2">
                                    <button
                                        onClick={handleClose}
                                        className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium rounded-lg text-sm transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        disabled={loading || !rating}
                                        onClick={reviewHandler}
                                        className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium rounded-lg text-sm transition-all shadow-lg shadow-indigo-600/20 active:scale-95"
                                    >
                                        {loading ? 'Submitting...' : existingReview ? 'Update' : 'Submit'}
                                    </button>
                                </div>

                            </div>
                        </div>
                    </div>
                )}

            </div>
        </Fragment>
    )
}