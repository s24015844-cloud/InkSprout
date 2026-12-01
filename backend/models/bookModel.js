const mongoose = require('mongoose')

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Please enter book Title"],
        trim: true,
        maxLength: [150, "Book name cannot exceed 150 characters"]
    },
    author: {
        type: String,
        required: [true, "Please enter author name"],
        trim: true,
        maxLength: [100, "Author name cannot exceed 100 characters"]
    },
    price: {
        type: Number,
        default: 0.0,
        min: [0, "Price cannot be negative"]
    },
    description: {
        type: String,
        required: [true, "Please enter book description"]
    },
    language: {
        type: String,
        trim: true,
        maxLength: [100, "Book language cannot exceed 100 characters"],
        required: [true, "Please enter book language"]
    },
    ratings: {
        type: Number,
        default: 0,
        min: 0,
        max: 5
    },
    images: [
        {
            image: {
                type: String,
                required: true
            }
        }],
    category: {
        type: String,
        required: [true, "Please select a category"],
        enum: {
            values: [
                'Fiction',
                'Mystery',
                'Science',
                'History',
                'Children',
                'Self-growth'
            ],
            message: "Please select correct category"
        }
    },
    isbn: {
        type: String,
        trim: true,
        unique: true,
        sparse: true
    },
    pages: {
        type: Number,
        min: 1
    },
    publisher: {
        type: String,
        required: [true, "Please enter book publisher"]
    },
    stock: {
        type: Number,
        required: [true, "Please enter book stock"],
        min: [0, "Stock cannot be negative"],
        max: [99999, "Stock cannot exceed 99999"]
    },
    numOfReviews: {
        type: Number,
        default: 0
    },
    reviews: [
        {
            user: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'User'
            },
            rating: {
                type: Number,
                required: true,
                min: 1,
                max: 5
            },
            comment: {
                type: String,
                required: true
            }
        }],
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    publishedAt: {
        type: Date,
        default: Date.now
    },
    isNewArrival: {type: Boolean, default: false},
    isActive: {type: Boolean, default: true},
    createdAt:{type: Date, default: Date.now},
})

bookSchema.index({name: 'text', author: 'text'})

let schema = mongoose.model('Book', bookSchema)
module.exports = schema