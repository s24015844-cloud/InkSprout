import {createSlice} from "@reduxjs/toolkit";

const booksSlice = createSlice({
    name: 'books',
    initialState: {
        loading: false,
        books: [],
        sampleBooks: [],
        resentBooks: [],
    },
    reducers: {
        booksRequest(state, action) {
            return {
                ...state,
                loading: true
            }
        },
        booksSuccess(state, action) {
            return {
                ...state,
                loading: false,
                books: action.payload.books,
                booksCount: action.payload.count,
                resPerPage: action.payload.resPerPage,
            }
        },
        booksFail(state, action) {
            return {
                ...state,
                loading: false,
                error: action.payload,
            }
        },
        adminBooksRequest(state, action) {
            return {
                ...state,
                loading: true
            }
        },
        adminBooksSuccess(state, action) {
            return {
                ...state,
                loading: false,
                books: action.payload.books
            }
        },
        adminBooksFail(state, action) {
            return {
                ...state,
                loading: false,
                error: action.payload,
            }
        },
        clearError(state, action) {
            return {
                ...state,
                error: null,
            }
        },
        getSampleBooKRequest(state, action) {
            return {
                ...state,
                loading: true,
            }
        },
        getSampleBooKSuccess(state, action) {
            return {
                ...state,
                loading: false,
                sampleBooks: action.payload.book,
            }
        },
        getSampleBooKFail(state, action) {
            return {
                ...state,
                loading: false,
                error: action.payload
            }
        },
        getResentBooKRequest(state, action) {
            return {
                ...state,
                loading: true,
            }
        },
        getRecentBooKSuccess(state, action) {
            return {
                ...state,
                loading: false,
                resentBooks: action.payload.books,
            }
        },
        getRecentBooKFail(state, action) {
            return {
                ...state,
                loading: false,
                error: action.payload
            }
        }
    }
})

const {actions, reducer} = booksSlice
export const {
    booksRequest,
    booksSuccess,
    booksFail,
    adminBooksRequest,
    adminBooksSuccess,
    adminBooksFail,
    clearError,
    getSampleBooKRequest,
    getSampleBooKSuccess,
    getSampleBooKFail,
    getResentBooKRequest,
    getRecentBooKSuccess,
    getRecentBooKFail
} = actions


export default reducer