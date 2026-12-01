import { combineReducers, configureStore } from '@reduxjs/toolkit';
// import {thunk} from 'redux-thunk';
import booksReducer from './slices/booksSlice';
import bookReducer from './slices/bookSlice';
import authReducer from './slices/authSlice';
import cartReducer from './slices/cartSlice';
import wishlistReducer from './slices/wishlistSlice';
import orderReducer from './slices/orderSlice';
import userReducer from './slices/userSlice';


const reducer = combineReducers({
    booksState: booksReducer,
    bookState: bookReducer,
    authState: authReducer,
    cartState: cartReducer,
    orderState: orderReducer,
    userState: userReducer,
    wishlistState: wishlistReducer
})

const store = configureStore({
    reducer,
    // middleware: [thunk]
})

export default store;