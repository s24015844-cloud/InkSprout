const express = require('express')
const multer = require('multer')
const path = require('path')
const fs = require('fs')
const fileType = require('file-type')

const upload = multer({
    storage: multer.diskStorage({
        destination: (req, file, cb) => {
            const uploadPath = path.join(__dirname, '..', 'uploads', 'user')

            if (!fs.existsSync(uploadPath)) {
                fs.mkdirSync(uploadPath, {recursive: true})
            }

            cb(null, uploadPath)
        },
        filename: (req, file, cb) => {
            // cb(null, file.originalname)
            cb(null, Date.now() + '-' + file.originalname)
        }
    })
})

const validateImage = async (req, res, next) => {
    if (!req.file) return next(); // If no file was uploaded, move on

    try {
        // Inspect the actual binary signature of the saved file
        const detectedType = await fileType.fileTypeFromFile(req.file.path);
        const allowedMimeTypes = ['image/jpeg', 'image/png', 'image/webp'];

        // Check if file-type recognized it AND it matches allowed image types
        if (!detectedType || !allowedMimeTypes.includes(detectedType.mime)) {
            fs.unlinkSync(req.file.path);
            return res.status(400).json({
                message: 'The File is not a valid image.'
            });
        }
        next();
    } catch (err) {
        // Cleanup file if an unexpected error occurs
        if (req.file && fs.existsSync(req.file.path)) {
            fs.unlinkSync(req.file.path);
        }
        next(err);
    }
};


const {
    registerUser,
    loginUser,
    logoutUser,
    forgotPassword,
    resetPassword,
    getUserProfile, changePassword, updateProfile, getAllUsers, getUser, deleteUser, updateUser
} = require('../controllers/userController')
const {isAuthenticatedUser, authorizeRoles} = require("../middlewares/authenticate");
const router = express.Router()

router.route('/register').post(upload.single('avatar'),validateImage, registerUser)
router.route('/login').post(loginUser)
router.route('/logout').get(logoutUser)
router.route('/password/forgot').post(forgotPassword)
router.route('/password/reset/:token').post(resetPassword)
router.route('/password/change').put(isAuthenticatedUser, changePassword)
router.route('/user/profile').get(isAuthenticatedUser, getUserProfile)
router.route('/user/update').put(isAuthenticatedUser, upload.single('avatar'),validateImage, updateProfile)


// Admin routs
router.route('/admin/users').get(isAuthenticatedUser, authorizeRoles('admin'), getAllUsers)
router.route('/admin/user/:id')
    .get(isAuthenticatedUser, authorizeRoles('admin'), getUser)
    .put(isAuthenticatedUser, authorizeRoles('admin'), updateUser)
    .delete(isAuthenticatedUser, authorizeRoles('admin'), deleteUser)


module.exports = router