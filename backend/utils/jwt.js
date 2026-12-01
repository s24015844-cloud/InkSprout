const sendJwtToken = (user, statusCode, res) => {

    // Creating JWT Token
    const token = user.getJwtToken();

    // Setting Cookies

    const options = {
        expires: new Date(Date.now() + process.env.COOKIE_EXPIRES_TIME * 1000 * 60 * 60 * 24),
        // expires: new Date(Date.now() + process.env.COOKIE_EXPIRES_TIME * 1000),
        httpOnly: true
    }

    const userWithoutPassword = user.toObject();
    delete userWithoutPassword.password;
    res.status(statusCode).cookie('token', token, options).json({
        success: true,
        token,
        user: userWithoutPassword
    });
}

module.exports = sendJwtToken;