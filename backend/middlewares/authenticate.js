const jwt = require('jsonwebtoken')
const User = require('../models/userModel')
const cachAsyncError = require('../middlewares/cachAsyncError')
const ErrorHandler = require('../utils/errorHandler')

exports.isAuthenticatedUser = cachAsyncError(async (req, res, next) => {
    const { token } = req.cookies

    if (!token) {
        return next(new ErrorHandler('Login First to handle this resource', 401))
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    req.user = await User.findById(decoded.id)
    next()

})

exports.authorizeRoles = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return next(new ErrorHandler(`Role ${req.user.role} Not Allowed`, 401))
        }
        next()
    }
}

