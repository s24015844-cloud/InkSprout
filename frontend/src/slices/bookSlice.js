import {createSlice} from "@reduxjs/toolkit";

const bookSlice = createSlice({
    name: 'book',
    initialState: {
        loading: false,
        book: {},
        isReviewSubmitted: false,
        isBookCreated: false,
        isBookDeleted: false,
        isBookUpdated: false,
        isReviewDeleted: false,
        reviews: [],
        error: null
    },
    reducers: {
        bookRequest(state, action) {
            return {
                ...state,
                loading: true,
            }
        },
        bookSuccess(state, action) {
            return {
                ...state,
                loading: false,
                book: action.payload.book,
            }
        },
        bookFail(state, action) {
            return {
                ...state,
                loading: false,
                error: action.payload,
            }
        },
        clearBook(state, action) {
            return {
                ...state,
                book: {}
            }
        },
        createReviewRequest(state, action) {
            return {
                ...state,
                loading: true,
            }
        },
        createReviewSuccess(state, action) {
            return {
                ...state,
                loading: false,
                isReviewSubmitted: true
            }
        },
        createReviewFail(state, action) {

            return {
                ...state,
                loading: false,
                error: action.payload
            }
        },
        clearReviewSubmited(state, action) {
            return {
                ...state,
                isReviewSubmitted: false
            }
        },
        clearError(state, action) {
            return {
                ...state,
                error: null
            }
        },
        newBookRequest(state, action) {
            return {
                ...state,
                loading: true,
            }
        },
        newBookSuccess(state, action) {
            return {
                ...state,
                loading: false,
                book: action.payload.book,
                isBookCreated: true
            }
        },
        newBookFail(state, action) {
            return {
                ...state,
                loading: false,
                error: action.payload
            }
        },
        clearBookCreated(state, action) {
            return {
                ...state,
                isBookCreated: false
            }
        },
        deleteBookRequest(state, action) {
            return {
                ...state,
                loading: true,
            }
        },
        deleteBookSuccess(state, action) {
            return {
                ...state,
                loading: false,
                isBookDeleted: true
            }
        },
        deleteBookFail(state, action) {
            return {
                ...state,
                loading: false,
                error: action.payload
            }
        },
        clearBookDeleted(state, action) {
            return {
                ...state,
                isBookDeleted: false
            }
        },
        updateBookRequest(state, action) {
            return {
                ...state,
                loading: true,
            }
        },
        updateBookSuccess(state, action) {
            return {
                ...state,
                loading: false,
                book: action.payload.book,
                isBookUpdated: true
            }
        },
        updateBookFail(state, action) {
            return {
                ...state,
                loading: false,
                error: action.payload
            }
        },
        clearBookUpdated(state, action) {
            return {
                ...state,
                isBookUpdated: false
            }
        },
        reviewsRequest(state, action) {
            return {
                ...state,
                loading: true,
            }
        },
        reviewsSuccess(state, action) {
            return {
                ...state,
                loading: false,
                reviews: action.payload.reviews,
            }
        },
        reviewsFail(state, action) {
            return {
                ...state,
                loading: false,
                error: action.payload
            }
        },
        deleteReviewRequest(state, action) {
            return {
                ...state,
                loading: true,
            }
        },
        deleteReviewSuccess(state, action) {
            return {
                ...state,
                loading: false,
                isReviewDeleted: true
            }
        },
        deleteReviewFail(state, action) {
            return {
                ...state,
                loading: false,
                error: action.payload
            }
        },
        clearReviewDeleted(state, action) {
            return {
                ...state,
                isReviewDeleted: false
            }
        }
    }
})

const {actions, reducer} = bookSlice
export const {
    bookRequest,
    bookSuccess,
    bookFail,
    createReviewRequest,
    createReviewSuccess,
    createReviewFail,
    clearReviewSubmited,
    clearError,
    clearBook,
    newBookRequest,
    newBookSuccess,
    newBookFail,
    clearBookCreated,
    deleteBookRequest,
    deleteBookSuccess,
    deleteBookFail,
    clearBookDeleted,
    updateBookRequest,
    updateBookSuccess,
    updateBookFail,
    clearBookUpdated,
    reviewsRequest,
    reviewsSuccess,
    reviewsFail,
    deleteReviewRequest,
    deleteReviewSuccess,
    deleteReviewFail,
    clearReviewDeleted
} = actions
export default reducer