const express = require('express')
const app = express()
const dotenv = require('dotenv')
const errorMiddleware = require('./middlewares/error')
const cookieParser = require('cookie-parser')
const path = require('path')

dotenv.config({path: path.join(__dirname, 'config', 'config.env')})


app.use(express.json())
app.use(cookieParser())
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))


const books = require('./routes/bookRouts')
const users = require('./routes/userRouts')
const order = require('./routes/orderRouts');
const payment = require('./routes/paymentRouts');

app.use('/api/v1/', books)
app.use('/api/v1/', users)
app.use('/api/v1/', order)
app.use('/api/v1/', payment)

if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.join(__dirname, '..', 'frontend', 'build')))
    app.get('{*splat}', (req, res) => {
        res.sendFile(path.resolve(__dirname, '..', 'frontend', 'build', 'index.html'))
    })
}

app.use(errorMiddleware)

module.exports = app