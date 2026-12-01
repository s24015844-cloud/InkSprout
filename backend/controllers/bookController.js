const Book = require('../models/bookModel')
const ErrorHandler = require('../utils/errorHandler')
const cachAsyncError = require('../middlewares/cachAsyncError')
const APIFeatures = require('../utils/apiFeatures')


//Get ALl Book - /api/v1/books
exports.getBooks = async (req, res) => {
    const resPerPage = req.query.keyword ? 6 : 8
    let buildQuery = () => {
        return new APIFeatures(Book.find(), req.query).search().filter().sort()
    }
    const filteredBookCount = await buildQuery().query.countDocuments({})
    const books = await buildQuery().paginate(resPerPage).query
    res.status(200).json({
        success: true, count: filteredBookCount, resPerPage, books
    })
}


//Create Book - /api/v1/book/new
exports.newBooks = cachAsyncError(async (req, res) => {
    let images = []


    let BASE_URL = process.env.BACKEND_URL;
    if (process.env.NODE_ENV === 'production') {
        BASE_URL = `${req.protocol}://${req.get('host')}`;
    }

    if (req.files.length > 0) {
        req.files.forEach(file => {
            let url = `${BASE_URL}/uploads/book/${file.originalname}`
            images.push({image: url})
        })
    }
    req.body.images = images

    req.body.user = req.user.id
    const book = await Book.create(req.body)

    res.status(201).json({
        success: true, book
    })

})


//Get Single Book - /api/v1/book/:id
exports.getSingleBook = cachAsyncError(async (req, res, next) => {
    const book = await Book.findById(req.params.id).populate('reviews.user', 'name email')

    if (!book) {
        return next(new ErrorHandler("Book not found", 400))
    }
    res.status(201).json({
        success: true, book
    })
})

//Update a Book - /api/v1/book/:id
exports.updateBook = cachAsyncError(async (req, res) => {
    let BASE_URL = process.env.BACKEND_URL;
    if (process.env.NODE_ENV === 'production') {
        BASE_URL = `${req.protocol}://${req.get('host')}`;
    }

    let book = await Book.findById(req.params.id);

    if (!book) {
        return res.status(404).json({
            success: false,
            message: "Book not found"
        });
    }

    let images = [];

    // 1. Handle existing images that were kept
    let existingImages = req.body.existingImages;
    if (existingImages) {
        // Express can parse 'existingImages' as a single string or an array of strings
        if (typeof existingImages === "string") {
            images.push({ image: existingImages });
        } else if (Array.isArray(existingImages)) {
            images = existingImages.map(url => ({ image: url }));
        }
    }

    // 2. Handle newly uploaded files
    if (req.files && req.files.length > 0) {
        req.files.forEach(file => {
            let url = `${BASE_URL}/uploads/book/${file.originalname}`;
            images.push({ image: url });
        });
    }

    req.body.images = images;

    // Perform update
    book = await Book.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true
    });

    res.status(200).json({
        success: true,
        book
    });
});



//Delete Single Book - /api/v1/admin/book/:id
exports.deleteBook = cachAsyncError(async (req, res) => {
    const book = await Book.findById(req.params.id)
    if (!book) {
        return res.status(404).json({
            success: false, message: "Book not found"
        })
    }
    await book.deleteOne()
    res.status(200).json({
        success: true, message: "Book Deleted"
    })
})

// Get Admin Books - /api/v1/admin/books
exports.getAdminBook = cachAsyncError(async (req, res) => {
    const books = await Book.find();
    res.status(200).send({
        success: true, books
    })
})


//Create review - /api/v1/review
exports.createReview = cachAsyncError(async (req, res) => {
    const {bookId, rating, comment} = req.body
    const review = {
        user: req.user.id, rating, comment,
    }
    const book = await Book.findById(bookId)

    // Finding user review exist
    const isReviewed = book.reviews.find(review => {
        return review.user.toString() === req.user.id.toString()
    })

    if (isReviewed) {
        // Updating the review
        book.reviews.forEach((review) => {
            if (review.user.toString() === req.user.id.toString()) {
                review.comment = comment
                review.rating = rating
            }
        })
    } else {
        // Creating the review
        book.reviews.push(review)
        book.numOfReviews = book.reviews.length
    }

    // Find the everage of the book reviews
    book.ratings = book.reviews.reduce((acc, review) => {
        return acc + Number(review.rating)
    }, 0) / book.reviews.length
    book.ratings = isNaN(book.ratings) ? 0 : book.ratings

    await book.save({validateBeforeSave: false})
    res.status(200).json({
        success: true,
    })
})

//Get reviews - /api/v1/review/?id=id
exports.getReviews = cachAsyncError(async (req, res, next) => {
    try {
        const book = await Book.findById(req.query.id).populate('reviews.user', 'name email')
        res.status(200).json({
            success: true, reviews: book.reviews
        })
    } catch (error) {
        return next(new ErrorHandler(`Book not found with id this ${req.query.id}`, 404))
    }

})

//Delete reviews - /api/v1/review/?id=id_1&bookId=id_2
exports.deleteReview = cachAsyncError(async (req, res, next) => {
    const book = await Book.findById(req.query.bookId)
    if (!book) {
        return next(new ErrorHandler(`Book not found with id this ${req.params.id}`, 404))
    }

    // Filtering the reviews which does match the deleting review id
    const reviews = book.reviews.filter(review => {
        return review._id.toString() !== req.query.id.toString()
    })

    // Number of reviews
    const numOfReviews = reviews.length

    // Find the everage of the book reviews
    let ratings = reviews.reduce((acc, review) => {
        return acc + Number(review.rating)
    }, 0) / reviews.length
    ratings = isNaN(ratings) ? 0 : ratings

    // Update the Book Data
    await Book.findByIdAndUpdate(req.query.bookId, {
        reviews, numOfReviews, ratings
    })

    res.status(200).json({
        success: true
    })
})


// Get Sample Three Books - /api/v1/book/sample
exports.getThreeSampleBook = cachAsyncError(async (req, res, next) => {
    const book = await Book.aggregate([{$sample: {size: 3}}]);

    if (!book || book.length === 0) {
        return next(new ErrorHandler("No books found", 404));
    }

    res.status(200).json({
        success: true, count: book.length, book
    });
});


// Get Top Rated Recent Books - /api/v1/book/resent
exports.getTopRatedRecentBooks = cachAsyncError(async (req, res, next) => {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const books = await Book.aggregate([{
        $match: {
            createdAt: {$gte: sevenDaysAgo}
        }
    }, {
        $addFields: {
            numericRating: {$toDouble: "$ratings"}
        }
    }, {
        $sort: {numericRating: -1}
    }, {
        $limit: 7
    }, {
        $project: {numericRating: 0} // Remove the temporary calculated field
    }]);

    if (!books || books.length === 0) {
        return;
    }

    res.status(200).json({
        success: true,
        count: books.length,
        books
    });
});