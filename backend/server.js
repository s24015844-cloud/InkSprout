const app = require("./app")
const connectDatabase = require("./config/database")


connectDatabase()

const server = app.listen(process.env.PORT, () => {
    console.log(`Server listening to the Port: ${process.env.PORT} in ${process.env.NODE_ENV}`);

})

process.on('unhandledRejection', (err) => {
    console.log(`Error: ${err.message}`)
    console.log(`Shutting down the server due to unhandled rejection error\n`)
    server.close(() => {
        process.exit(1)
    })
})
process.on('uncaughtException', (err) => {
    console.log(`Error: ${err.message}`)
    console.log(`Shutting down the server due to Uncaught Exception  error\n`)
    server.close(() => {
        process.exit(1)
    })
})
