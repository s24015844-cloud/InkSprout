import {createSlice} from "@reduxjs/toolkit";

const authSlice = createSlice({
    name: 'user',
    initialState: {
        loading: true,
        isAuthenticated: false,
    },
    reducers: {
        clearError(state, action) {
            return {
                ...state,
                error: null,
            }
        },
// -----------Login--------------
        loginRequest(state, action) {
            return {
                ...state,
                loading: true,
            }
        },
        loginSuccess(state, action) {
            return {
                loading: false,
                isAuthenticated: true,
                user: action.payload.user,
            }
        },
        loginFail(state, action) {
            return {
                ...state,
                loading: false,
                error: action.payload,
            }
        },
// -----------Register-----------
        registerRequest(state, action) {
            return {
                ...state,
                loading: true,
            }
        },
        registerSuccess(state, action) {
            return {
                loading: false,
                isAuthenticated: true,
                user: action.payload.user,
            }
        },
        registerFail(state, action) {
            return {
                ...state,
                loading: false,
                error: action.payload,
            }
        },
// -----------LoadUser-----------
        loadUserRequest(state, action) {
            return {
                ...state,
                loading: true,
            }
        },
        loadUserSuccess(state, action) {
            return {
                loading: false,
                isAuthenticated: true,
                user: action.payload.user,
            }
        },
        loadUserFail(state, action) {
            return {
                ...state,
                loading: false,
                // error: action.payload,
            }
        },
// -----------Logout-----------
        logoutSuccess(state, action) {
            return {
                loading: false,
                isAuthenticated: false,
            }
        },
        logoutFail(state, action) {
            return {
                ...state,
                error: action.payload,
            }
        },
// -----------UpdatePassword-----
        updatePasswordRequest(state, action) {
            return {
                ...state,
                loading: true,
                isUpdated: false,
            }
        },
        updatePasswordSuccess(state, action) {
            return {
                ...state,
                loading: false,
                isUpdated: true,
            }
        },
        updatePasswordFail(state, action) {
            return {
                ...state,
                loading: false,
                error: action.payload,
            }
        },
// -----------UpdateProfile-------------
        updateUserRequest(state, action) {
            return {
                ...state,
                loading: true,
                isUpdated: false,
            }
        },
        updateUserSuccess(state, action) {
            return {
                ...state,
                loading: false,
                isUpdated: true,
                user: action.payload.user,
            }
        },
        updateUserFail(state, action) {
            return {
                ...state,
                loading: false,
                error: action.payload,
            }
        },
        clearUpdateUser(state, action) {
            return {
                ...state,
                isUpdated: false,
            }
        },
// -----------ForgotPassword-----
        forgotPasswordRequest(state, action) {
            return {
                ...state,
                loading: true,
                message: null,
            }
        },
        forgotPasswordSuccess(state, action) {
            return {
                ...state,
                loading: false,
                message: action.payload.message,
            }
        },
        forgotPasswordFail(state, action) {
            return {
                ...state,
                loading: false,
                error: action.payload,
            }
        },
// -----------ResetPassword------

        resetPasswordRequest(state, action) {
            return {
                ...state,
                loading: true,
            }
        },
        resetPasswordSuccess(state, action) {
            return {
                ...state,
                loading: false,
                isAuthenticated: true,
                user: action.payload.user
            }
        },
        resetPasswordFail(state, action) {
            return {
                ...state,
                loading: false,
                error: action.payload,
            }
        }


    }
})

const {actions, reducer} = authSlice
export const {
    clearError,
// -----Login--------------
    loginRequest,
    loginSuccess,
    loginFail,
// -----Register-----------
    registerRequest,
    registerSuccess,
    registerFail,
// -----LoadUser-----------
    loadUserRequest,
    loadUserSuccess,
    loadUserFail,
// -----Logout-------------
    logoutSuccess,
    logoutFail,
// -----UpdateProfile-------------
    updateUserRequest,
    updateUserSuccess,
    updateUserFail,
    clearUpdateUser,
// -----UpdatePassword-----
    updatePasswordFail,
    updatePasswordRequest,
    updatePasswordSuccess,
// -----ForgotPassword-----
    forgotPasswordRequest,
    forgotPasswordSuccess,
    forgotPasswordFail,
// -----ResetPassword------
    resetPasswordRequest,
    resetPasswordSuccess,
    resetPasswordFail
} = actions
export default reducer