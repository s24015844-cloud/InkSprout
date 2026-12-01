import {createSlice} from "@reduxjs/toolkit";


const booksSlice = createSlice({
    name: 'users',
    initialState: {
        loading: true,
        user: {},
        users: [],
        isUserDeleted: false,
        isUserUpdated: false,
    },
    reducers: {
        usersRequest(state, action) {
            return {
                ...state,
                loading: true
            }
        },
        usersSuccess(state, action) {
            return {
                ...state,
                loading: false,
                users: action.payload.users
            }
        },
        usersFail(state, action) {
            return {
                ...state,
                loading: false,
                error: action.payload,
            }
        },
        userRequest(state, action) {
            return {
                ...state,
                loading: true
            }
        },
        userSuccess(state, action) {
            return {
                ...state,
                loading: false,
                user: action.payload.user
            }
        },
        userFail(state, action) {
            return {
                ...state,
                loading: false,
                error: action.payload,
            }
        },
        deleteUserRequest(state, action) {
            return {
                ...state,
                loading: true
            }
        },
        deleteUserSuccess(state, action) {
            return {
                ...state,
                loading: false,
                isUserDeleted: true
            }
        },
        deleteUserFail(state, action) {
            return {
                ...state,
                loading: false,
                error: action.payload,
            }
        },
        updateUsersRequest(state, action) {
            return {
                ...state,
                loading: true
            }
        },
        updateUsersSuccess(state, action) {
            return {
                ...state,
                loading: false,
                isUserUpdated: true
            }
        },
        updateUsersFail(state, action) {
            return {
                ...state,
                loading: false,
                error: action.payload,
            }
        },
        clearUserDeleted(state, action) {
            return {
                ...state,
                isUserDeleted: false,
            }
        },
        clearUserUpdated(state, action) {
            return {
                ...state,
                isUserUpdated: false,
            }
        },
        clearError(state, action) {
            return {
                ...state,
                error: null
            }
        }
    }
})

const {actions, reducer} = booksSlice
export const {
    usersRequest,
    usersSuccess,
    usersFail,
    userRequest,
    userSuccess,
    userFail,
    deleteUserRequest,
    deleteUserSuccess,
    deleteUserFail,
    updateUsersRequest,
    updateUsersSuccess,
    updateUsersFail,
    clearUserDeleted,
    clearUserUpdated,
    clearError
} = actions


export default reducer