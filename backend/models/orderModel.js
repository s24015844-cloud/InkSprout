const mongoose = require('mongoose')

const orderSchema = mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
    shippingInfo: {
        address: { type: String, required: true },
        country: { type: String, required: true },
        city: { type: String, required: true },
        phoneNo: { type: String, required: true },
        postalCode: { type: String, required: true },
        state: { type: String, required: true }
    },
    orderItems: [{
        book: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'Book' },
        name: { type: String, required: true },
        price: { type: Number, required: true },
        image: { type: String, required: true },
        quantity: { type: String, required: true },
    }],
    paymentInfo: {
        id: { type: String, required: true },
        status: { type: String, required: true }
    },
    itemsPrice: { type: Number, required: true, default: 0.0 },
    taxPrice: { type: Number, required: true, default: 0.0 },
    shippingPrice: { type: Number, required: true, default: 0.0 },
    totalPrice: { type: Number, required: true, default: 0.0 },
    paidAt: { type: Date },
    deliveredAt: { type: Date },
    orderStatus: { type: String, required: true, default: 'Processing' },
    createdAt: { type: Date, default: Date.now },

})

let orderModel = mongoose.model('Order', orderSchema)
module.exports = orderModel