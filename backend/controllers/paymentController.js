const catchAsyncError = require("../middlewares/cachAsyncError");
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

exports.processPayment = catchAsyncError(async (req, res) => {

    const paymentIntent = await stripe.paymentIntents.create({
        description: 'Test Payment',
        metadata: { integration_check: 'accept_a_payment' },
        shipping: req.body.shipping,
        amount: req.body.amount,
        currency: 'usd'
    })
    res.status(200).json({
        success: true,
        client_secret: paymentIntent.client_secret
    })
})

exports.sendStripeApi = catchAsyncError(async (req, res) => {
    res.status(200).json({
        stripeApiKey: process.env.STRIPE_PUBLISHABLE_KEY
    })
})