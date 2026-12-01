const cachAsyncError = require('../middlewares/cachAsyncError')
const Order = require('../models/orderModel')
const Book = require('../models/bookModel')
const mongoose = require("mongoose");
const ErrorHandler = require('../utils/errorHandler')

//Create New Order - /api/v1/order/new
exports.newOrder = cachAsyncError(async (req, res, next) => {
    const {
        shippingInfo,
        orderItems,
        itemsPrice,
        taxPrice,
        shippingPrice,
        totalPrice,
        paymentInfo
    } = req.body

    const order = await Order.create({
        orderItems,
        shippingInfo,
        itemsPrice,
        taxPrice,
        shippingPrice,
        totalPrice,
        paymentInfo,
        paidAt: Date.now(),
        user: req.user.id
    })
    res.status(200).json({
        success: true,
        order
    })
})

//Get Single Order - /api/v1/order/:id
exports.getSingleOrder = cachAsyncError(async (req, res, next) => {
    const order = await Order.findById(req.params.id).populate('user', 'name email')
    if (!order) {
        return next(new ErrorHandler(`Order not found with id this ${req.params.id}`, 404))
    }
    res.status(200).json({
        success: true,
        order
    })
})

//Get Loggedin user Orders - /api/v1/myorders
exports.myOrders = cachAsyncError(async (req, res, next) => {
    const orders = await Order.find({user: req.user.id})
    res.status(200).json({
        success: true,
        orders
    })
})

//Admin: Get All Orders - /api/v1/orders
exports.orders = cachAsyncError(async (req, res, next) => {
    const orders = await Order.find()

    let totalAmount = 0
    orders.forEach(order => {
        totalAmount += order.totalPrice
    })

    res.status(200).json({
        success: true,
        totalAmount,
        orders
    })
})


//Update Order  / Order Status- /api/v1/order/:id
async function updateStock(bookId, quantity) {
    const book = await Book.findById(bookId)
    book.stock = book.stock - quantity
    await book.save({validateBeforeSave: false})
}

exports.updateOrder = cachAsyncError(async (req, res, next) => {
    const order = await Order.findById(req.params.id)

    if (order.orderStatus === 'Delivered') {
        return next(new ErrorHandler(`Order has been Already Delivered`, 404))
    }
    // Updating the book stock of each order item
    order.orderItems.forEach(orderItem => {
        updateStock(orderItem.book, orderItem.quantity)
    })

    order.orderStatus = req.body.orderStatus
    order.deliveredAt = Date.now()
    await order.save()
    res.status(200).json({
        success: true,
        order
    })

})

//Delete Order - /api/v1/order/:id
exports.deleteOrder = cachAsyncError(async (req, res, next) => {
    const order = await Order.findById(req.params.id)
    if (!order) {
        return next(new ErrorHandler(`Order not found with id this ${req.params.id}`, 404))
    }
    await order.deleteOne()
    res.status(200).json({
        success: true,
        order
    })
})

