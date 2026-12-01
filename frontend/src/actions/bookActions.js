import axios from "axios";
import {
    booksFail,
    booksRequest,
    booksSuccess,
    adminBooksRequest,
    adminBooksSuccess,
    adminBooksFail, getSampleBooKRequest, getSampleBooKSuccess, getSampleBooKFail, getResentBooKRequest,
    getRecentBooKSuccess, getRecentBooKFail
} from "../slices/booksSlice";
import {
    createReviewFail,
    createReviewRequest,
    createReviewSuccess,
    bookFail,
    bookRequest,
    bookSuccess,
    newBookRequest,
    newBookSuccess,
    newBookFail,
    deleteBookRequest,
    deleteBookSuccess,
    deleteBookFail,
    updateBookRequest,
    updateBookSuccess,
    updateBookFail, reviewsRequest, reviewsSuccess, reviewsFail, deleteReviewRequest, deleteReviewSuccess,
    deleteReviewFail
} from "../slices/bookSlice";


export const getBook = id => async (dispatch) => {
    try {
        dispatch(bookRequest())
        const {data} = await axios.get(`/api/v1/book/${id}`)
        dispatch(bookSuccess(data))
    } catch (error) {
        dispatch(bookFail(error.response?.data?.message || error.message || "Something went wrong"))

    }

}


export const getBooks = (keyword, price, category, rating, currentPage, sort) => async (dispatch) => {
    try {
        dispatch(booksRequest())
        let link = `/api/v1/books?page=${currentPage}`
        if (keyword) {
            link += `&keyword=${keyword}`;
        }
        if (price) {
            link += `&price[gte]=${price[0]}&price[lte]=${price[1]}`;
        }
        if (category && category !== "All") {
            link += `&category=${category}`;
        }
        if (rating) {
            // link += `&ratings=${rating}`;
            link += `&ratings[gte]=${rating[0]}&ratings[lte]=${rating[1]}`;
        }
        if (sort) {
            link += `&sort=${sort}`;
        }
        const {data} = await axios.get(link)
        dispatch(booksSuccess(data))
        category = null
    } catch (error) {
        dispatch(booksFail(error.response?.data?.message || error.message || "Something went wrong"))
    }
}

export const createReview = reviewData => async (dispatch) => {
    try {
        dispatch(createReviewRequest())
        const config = {
            headers: {
                'Content-Type': 'application/json'
            }
        }
        const {data} = await axios.put(`/api/v1/review`, reviewData, config)
        dispatch(createReviewSuccess(data))
    } catch (error) {
        dispatch(createReviewFail(error.response?.data?.message || error.message || "Something went wrong"))

    }

}


export const getAdminBooks = async (dispatch) => {
    try {
        dispatch(adminBooksRequest())
        const {data} = await axios.get(`/api/v1/admin/books`)
        dispatch(adminBooksSuccess(data))
    } catch (error) {
        dispatch(adminBooksFail(error.response?.data?.message || error.message || "Something went wrong"))
    }
}

export const createNewBook = bookData => async (dispatch) => {
    try {
        dispatch(newBookRequest())
        const config = {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        }
        const {data} = await axios.post(`/api/v1/admin/book/new`, bookData, config)
        dispatch(newBookSuccess(data))
    } catch (error) {
        dispatch(newBookFail(error.response?.data?.message || error.message || "Something went wrong"))
    }
}

export const deleteBook = id => async (dispatch) => {
    try {
        dispatch(deleteBookRequest())
        const {data} = await axios.delete(`/api/v1/admin/book/${id}`)
        dispatch(deleteBookSuccess(data))
    } catch (error) {
        dispatch(deleteBookFail(error.response?.data?.message || error.message || "Something went wrong"))
    }
}

export const updateBook = (id, bookData) => async (dispatch) => {
    try {
        dispatch(updateBookRequest())
        const config = {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        }
        const {data} = await axios.put(`/api/v1/admin/book/${id}`, bookData, config)
        dispatch(updateBookSuccess(data))
    } catch (error) {
        dispatch(updateBookFail(error.response?.data?.message || error.message || "Something went wrong"))
    }
}


export const getReviews = id => async (dispatch) => {
    try {
        dispatch(reviewsRequest())
        const {data} = await axios.get(`/api/v1/admin/reviews`, {params: {id}})
        dispatch(reviewsSuccess(data))
    } catch (error) {
        dispatch(reviewsFail(error.response?.data?.message || error.message || "Something went wrong"))

    }
}

export const deleteReview = (bookId, id) => async (dispatch) => {
    try {
        dispatch(deleteReviewRequest())
        await axios.delete(`/api/v1/admin/review`, {params: {bookId, id}})
        dispatch(deleteReviewSuccess())
    } catch (error) {
        dispatch(deleteReviewFail(error.response?.data?.message || error.message || "Something went wrong"))
    }
}


export const getSampleBooks = async (dispatch) => {
    try {
        dispatch(getSampleBooKRequest())
        const {data} = await axios.get('/api/v1/book/sample');
        dispatch(getSampleBooKSuccess(data))
    } catch (error) {
        dispatch(getSampleBooKFail(error.response?.data?.message || error.message || "Something went wrong"))
    }
};

export const getResentBooks = async (dispatch) => {
    try {
        dispatch(getResentBooKRequest())
        const {data} = await axios.get('/api/v1/book/resent');
        dispatch(getRecentBooKSuccess(data))
    } catch (error) {
        dispatch(getRecentBooKFail(error.response?.data?.message || error.message || "Something went wrong"))
    }
};