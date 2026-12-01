const mongoose = require("mongoose");
const validator = require("validator");
const bcrypt = require("bcrypt")
const jwt = require('jsonwebtoken')
const crypto = require('crypto')

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Plese Enter Name"]
    },
    email: {
        type: String,
        requires: true,
        unique: true,
        validate: [validator.isEmail, "Plese Enter Valid Email"]
    },
    password: {
        type: String,
        required: true,
        select: false,
        maxlength: [8, "Password cannot exceed 6 charecters"]
    },
    avatar: {
        type: String,
    },
    role: {
        type: String,
        default: 'user'
    },
    resetPasswordToken: String,
    resetPasswordTokenExpire: Date,
    createdAt: {
        type: Date,
        default: Date.now
    }
})

userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) {
        return
    }
    this.password = await bcrypt.hash(this.password, 10)
})

userSchema.methods.getJwtToken = function () {
    return jwt.sign({id: this.id}, process.env.JWT_SECRET, {expiresIn: process.env.JWT_EXPIRES})
}
userSchema.methods.isValidPassword = async function (enteredPassword) {
    return bcrypt.compare(enteredPassword, this.password)
}
userSchema.methods.getResetToken = function (enteredPassword) {
    // Generate Token
    const token = crypto.randomBytes(20).toString("hex")
    // Generate Hash and set to resetPasswordtoken 
    this.resetPasswordToken = crypto.createHash('sha256').update(token).digest('hex')
    // Set token expire time
    this.resetPasswordTokenExpire = Date.now() + 30 * 1000 * 60

    return token
}

let schema = mongoose.model('User', userSchema)
module.exports = schema