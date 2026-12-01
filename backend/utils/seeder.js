const bookData = require('../data/books.json')
const Book = require('../models/bookModel')
const dotenv = require('dotenv')
const connectDatabase = require('../config/database')


const path = require('path')
dotenv.config({ path: path.join(__dirname, '..', 'config', 'config.env') })


const seedData = async () => {
    try {
        connectDatabase()

        await Book.deleteMany()
        console.log('All Data Dleted')

        await Book.insertMany(bookData)
        console.log('All Data Added')

    } catch (error) {
        console.log(error.message)
    }
    process.exit()

}

seedData()