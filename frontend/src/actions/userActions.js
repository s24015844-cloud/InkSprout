import {
    clearError,
    forgotPasswordFail, forgotPasswordRequest, forgotPasswordSuccess, loadUserFail, loadUserRequest, loadUserSuccess,
    loginFail,
    loginRequest,
    loginSuccess, logoutFail, logoutSuccess,
    registerFail,
    registerRequest,
    registerSuccess, updateUserFail,
    updatePasswordFail, updatePasswordRequest, updatePasswordSuccess, updateUserRequest, updateUserSuccess,
    resetPasswordRequest, resetPasswordSuccess, resetPasswordFail
} from "../slices/authSlice";
import axios from "axios";
import {
    deleteUserFail,
    deleteUserRequest,
    deleteUserSuccess, updateUsersFail, updateUsersRequest, updateUsersSuccess,
    userFail,
    userRequest,
    usersFail,
    usersRequest,
    usersSuccess,
    userSuccess
} from "../slices/userSlice";

export const login = (email, password) => async (dispacth) => {
    try {
        dispacth(loginRequest());
        const {data} = await axios.post(`/api/v1/login`, {email, password})
        dispacth(loginSuccess(data))
    } catch (error) {
        dispacth(loginFail(error.response?.data?.message || error.message || "Something went wrong"))
    }
}

export const clearAuthError = dispacth => {
    dispacth(clearError())
}

export const register = (userData) => async (dispacth) => {
    try {
        dispacth(registerRequest());
        const config = {
            headers: {
                'content-type': 'multipart/form-data',
            }
        }
        const {data} = await axios.post(`/api/v1/register`, userData, config)
        dispacth(registerSuccess(data))
    } catch (error) {
        dispacth(registerFail(error.response?.data?.message || error.message || "Something went wrong"))
    }
}

export const loadUser = async (dispacth) => {
    try {
        dispacth(loadUserRequest());
        const {data} = await axios.get(`/api/v1/user/profile`)
        dispacth(loadUserSuccess(data))
    } catch (error) {
        dispacth(loadUserFail(error.response?.data?.message || error.message || "Something went wrong"))
    }
}
export const logout = async (dispacth) => {
    try {
        await axios.get(`/api/v1/logout`)
        dispacth(logoutSuccess())
    } catch (error) {
        dispacth(logoutFail(error.response?.data?.message || error.message || "Something went wrong"))
    }
}


export const updateProfile = (userData) => async (dispacth) => {
    try {
        dispacth(updateUserRequest());
        const config = {
            headers: {
                'content-type': 'multipart/form-data',
            }
        }
        const {data} = await axios.put(`/api/v1/user/update`, userData, config)
        dispacth(updateUserSuccess(data))
    } catch (error) {
        dispacth(updateUserFail(error.response?.data?.message || error.message || "Something went wrong"))
    }
}

export const updatePassword = (formData) => async (dispacth) => {
    try {
        dispacth(updatePasswordRequest());
        const config = {
            headers: {
                'Content-type': 'application/json',
            }
        }
        await axios.put(`/api/v1/password/change`, formData, config)
        dispacth(updatePasswordSuccess())
    } catch (error) {
        dispacth(updatePasswordFail(error.response?.data?.message || error.message || "Something went wrong"))
    }
}


export const forgotPassword = (formData) => async (dispacth) => {
    try {
        dispacth(forgotPasswordRequest());
        const config = {
            headers: {
                'Content-type': 'application/json',
            }
        }
        const {data} = await axios.post(`/api/v1/password/forgot`, formData, config)
        dispacth(forgotPasswordSuccess(data))
    } catch (error) {
        dispacth(forgotPasswordFail(error.response?.data?.message || error.message || "Something went wrong"))
    }
}


export const resetPassword = (formData, token) => async (dispacth) => {
    try {
        dispacth(resetPasswordRequest());
        const config = {
            headers: {
                'Content-type': 'application/json',
            }
        }
        const {data} = await axios.post(`/api/v1/password/reset/${token}`, formData, config)
        dispacth(resetPasswordSuccess(data))
    } catch (error) {
        dispacth(resetPasswordFail(error.response?.data?.message || error.message || "Something went wrong"))
    }
}


export const getAllUsers = async (dispacth) => {
    try {
        dispacth(usersRequest());
        const {data} = await axios.get(`/api/v1/admin/users`)
        dispacth(usersSuccess(data))
    } catch (error) {
        dispacth(usersFail(error.response?.data?.message || error.message || "Something went wrong"))
    }
}

export const getUser = id => async (dispacth) => {
    try {
        dispacth(userRequest());
        const {data} = await axios.get(`/api/v1/admin/user/${id}`)
        dispacth(userSuccess(data))
    } catch (error) {
        dispacth(userFail(error.response?.data?.message || error.message || "Something went wrong"))
    }
}

export const deleteUser = id => async (dispacth) => {
    try {
        dispacth(deleteUserRequest());
        const {data} = await axios.delete(`/api/v1/admin/user/${id}`)
        dispacth(deleteUserSuccess(data))
    } catch (error) {
        dispacth(deleteUserFail(error.response?.data?.message || error.message || "Something went wrong"))
    }
}
export const updateUser = (id, formData) => async (dispacth) => {
    try {
        dispacth(updateUsersRequest());
        const config = {
            headers: {
                'Content-type': 'application/json',
            }
        }
        const {data} = await axios.put(`/api/v1/admin/user/${id}`, formData, config)
        dispacth(updateUsersSuccess(data))
    } catch (error) {
        dispacth(updateUsersFail(error.response?.data?.message || error.message || "Something went wrong"))
    }
}