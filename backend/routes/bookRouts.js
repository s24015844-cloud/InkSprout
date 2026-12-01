const express = require('express')
const {
    getBooks,
    newBooks,
    getSingleBook,
    updateBook,
    deleteBook,
    getAdminBook,
    createReview, getReviews, deleteReview, getThreeSampleBook, getTopRatedRecentBooks
} = require('../controllers/bookController')
const {isAuthenticatedUser, authorizeRoles} = require('../middlewares/authenticate')
const router = express.Router()
const multer = require('multer')
const path = require('path')
const fs = require("fs");


const upload = multer({
    storage: multer.diskStorage({
        destination: (req, file, cb) => {
            const uploadPath = path.join(__dirname, '..', 'uploads', 'book')

            if (!fs.existsSync(uploadPath)) {
                fs.mkdirSync(uploadPath, {recursive: true})
            }
            cb(null, uploadPath)

        },
        filename: (req, file, cb) => {
            cb(null, file.originalname = `${Date.now()}-${file.originalname}`)
        }
    })
})


// router.route('/books').get(isAuthenticatedUser, getBooks)
router.route('/books').get(getBooks)
router.route('/book/sample').get(getThreeSampleBook)
router.route('/book/resent').get(getTopRatedRecentBooks)
router.route('/book/:id').get(getSingleBook)
router.route('/review').put(isAuthenticatedUser, createReview)


// Admin routs
router.route('/admin/book/new').post(isAuthenticatedUser, authorizeRoles('admin'), upload.array('images', 10), newBooks)
router.route('/admin/books').get(isAuthenticatedUser, authorizeRoles('admin'), getAdminBook)
router.route('/admin/book/:id').delete(isAuthenticatedUser, authorizeRoles('admin'), deleteBook)
router.route('/admin/book/:id').put(isAuthenticatedUser, authorizeRoles('admin'), upload.array('images', 10), updateBook)
router.route('/admin/reviews').get(isAuthenticatedUser, authorizeRoles('admin'), getReviews)
router.route('/admin/review').delete(isAuthenticatedUser, authorizeRoles('admin'), deleteReview)


module.exports = router
