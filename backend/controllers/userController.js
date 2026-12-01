const User = require('../models/userModel')
const cachAsyncError = require('../middlewares/cachAsyncError')
const sendJwtToken = require('../utils/jwt')
const ErrorHandler = require('../utils/errorHandler')
const sendEmail = require('../utils/email')
const crypto = require('crypto')


//Create User - /api/v1/book/register
exports.registerUser = cachAsyncError(async (req, res, next) => {
    const {name, email, password} = req.body
    let avatar;

    let BASE_URL = process.env.BACKEND_URL;
    if (process.env.NODE_ENV === 'production') {
        BASE_URL = `${req.protocol}://${req.get('host')}`;
    }

    if (req.file) {
        avatar = `${BASE_URL}/uploads/user/${req.file.originalname}`
    }
    const user = await User.create({
        name,
        email,
        password,
        avatar
    })

    sendJwtToken(user, 201, res)

})


//Login User - /api/v1/login
exports.loginUser = cachAsyncError(async (req, res, next) => {
    const {email, password} = req.body

    if (!email || !password) {
        return next(new ErrorHandler('Please Enter Email & Password', 401))
    }

    const user = await User.findOne({email}).select('+password')

    if (!user) {
        return next(new ErrorHandler('Invalid Email or Password', 401))
    }
    if (!await user.isValidPassword(password)) {
        return next(new ErrorHandler('Invalid Email or Password', 401))
    }

    sendJwtToken(user, 201, res)

})


//Logout User - /api/v1/logout
exports.logoutUser = (req, res, next) => {
    res.cookie('token', null, {
        expires: new Date(Date.now()),
        httpOnly: true
    }).status(200).json({
        success: true,
        message: "Loggedout"
    })
}

//Forgot Password User - /api/v1/password/forgot
exports.forgotPassword = cachAsyncError(async (req, res, next) => {
    const user = await User.findOne({email: req.body.email})
    if (!user) {
        return next(new ErrorHandler('User not found with this email', 401))
    }
    const resetToken = user.getResetToken()
    await user.save({validateBeforeSave: false})

    // Create reset url
    let BASE_URL = process.env.FRONTEND_URL;
    if (process.env.NODE_ENV === 'production') {
        BASE_URL = `${req.protocol}://${req.get('host')}`;
    }

    const resetUrl = `${BASE_URL}/password/reset/${resetToken}`
    const message = `Your Password reset Url is as follows \n\n${resetUrl}\n\nIf you have not requested this email,then ignor it.`

    try {
        sendEmail({
            email: user.email,
            subject: 'InkSprout password reset email',
            message
        })
        res.status(200).json({success: true, message: `Email sent to ${user.email}`})
    } catch (error) {
        user.resetPasswordToken = undefined
        user.resetPasswordTokenExpire = undefined
        await user.save({validateBeforeSave: false})
        return next(new ErrorHandler(error.message, 500))
    }

})

//Reset Password User - /api/v1/password/reset/:token
exports.resetPassword = cachAsyncError(async (req, res, next) => {
    const resetPasswordToken = crypto.createHash('sha256').update(req.params.token).digest('hex')
    const user = await User.findOne({
        resetPasswordToken,
        resetPasswordTokenExpire: {
            $gte: Date.now()
        }
    })
    if (!user) {
        return next(new ErrorHandler('Password reset token is invalid or expired', 401))
    }
    if (req.body.password !== req.body.confirmPassword) {
        return next(new ErrorHandler('Passwords does not match', 401))
    }
    user.password = req.body.password
    user.resetPasswordToken = undefined
    user.resetPasswordTokenExpire = undefined
    await user.save({validateBeforeSave: false})
    sendJwtToken(user, 201, res)
})

//Get User Profile  - /user/profile
exports.getUserProfile = cachAsyncError(async (req, res, next) => {
    const user = await User.findById(req.user.id)
    res.status(200).json({
        success: true,
        user
    })
})

//Change Password - /password/change
exports.changePassword = cachAsyncError(async (req, res, next) => {
    const user = await User.findById(req.user.id).select('+password')

    // Check old password
    if (!await user.isValidPassword(req.body.oldPassword)) {
        return next(new ErrorHandler('Old Password is incorrect', 401))
    }
    // assigning new password
    user.password = req.body.password
    await user.save()

    res.status(200).json({
        success: true,
        user
    })
})

//Update Profile - /user/update
exports.updateProfile = cachAsyncError(async (req, res) => {
    const newUserData = {
        name: req.body.name,
        email: req.body.email
    }
    if (req.file) {
        newUserData.avatar = `${req.protocol}://${req.host}/uploads/user/${req.file.originalname}`
    }

    const user = await User.findByIdAndUpdate(req.user.id, newUserData, {
        new: true,
        runValidators: true
    })
    res.status(200).json({
        success: true,
        user
    })
})

//Admin :Get All Users  -  /admin/users
exports.getAllUsers = cachAsyncError(async (req, res, next) => {
    const users = await User.find()
    res.status(200).json({
        success: true,
        users
    })
})


//Admin :Get Specific User - /admin/user/:id
exports.getUser = cachAsyncError(async (req, res, next) => {
    const user = await User.findById(req.params.id)
    if (!user) {
        return next(new ErrorHandler('User not found with this id', 401))
    }
    res.status(200).json({
        success: true,
        user
    })
})

//Admin :Update User  - /admin/user/:id
exports.updateUser = cachAsyncError(async (req, res, next) => {
    const newUserData = {
        name: req.body.name,
        email: req.body.email,
        role: req.body.role
    }
    const user = await User.findByIdAndUpdate(req.params.id, newUserData, {
        // new: true,
        returnDocument: 'after',
        runValidators: true
    })
    res.status(200).json({
        success: true,
        user
    })

})

//Admin :Delete User - /admin/user/:id
exports.deleteUser = cachAsyncError(async (req, res, next) => {
    const user = await User.findById(req.params.id)
    if (!user) {
        return next(new ErrorHandler('User not found with this id', 401))
    }
    await user.deleteOne()
    res.status(200).json({
        success: true,
        user
    })
})
