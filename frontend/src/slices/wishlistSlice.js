import { createSlice } from "@reduxjs/toolkit";

const wishlistSlice = createSlice({
    name: 'wishlist',
    initialState: {
        loading: false,
        books: localStorage.getItem('wishlistItems')
            ? JSON.parse(localStorage.getItem('wishlistItems'))
            : []
    },
    reducers: {
        addWishlistItemRequest(state) {
            state.loading = true;
        },
        addWishlistItemSuccess(state, action) {
            const book = action.payload.book;
            const isItemExist = state.books.some(i => i._id === book._id);

            if (!isItemExist) {
                state.books.push(book);
                localStorage.setItem('wishlistItems', JSON.stringify(state.books));
            }
            state.loading = false;
        },
        removeWishlistItem(state, action) {
            // FIX: Check item._id against action.payload (which is book._id)
            const filterItems = state.books.filter(item => item._id !== action.payload);

            // Persist updated list to localStorage
            localStorage.setItem('wishlistItems', JSON.stringify(filterItems));

            state.books = filterItems;
            state.loading = false;
        }
    }
});

const { actions, reducer } = wishlistSlice;
export const {
    addWishlistItemRequest,
    addWishlistItemSuccess,
    removeWishlistItem,
} = actions;
export default reducer;