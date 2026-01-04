const express = require("express")
const cookieParser = require("cookie-parser")


console.log("APP FILE LOADED")

const userRoutes = require("./routes/userRoutes")
const productRoutes = require("./routes/productRoutes")
const orderRoutes = require("./routes/orderRoutes")
const { authRoutes } = require("./routes/authRoutes")

const { swaggerUi, swaggerSpec } = require("./swagger")

const app = express()

app.use(express.json())
app.use(cookieParser())

console.log("CALLING authRoutes")
authRoutes(app)

app.use("/users", userRoutes)
app.use("/products", productRoutes)
app.use("/orders", orderRoutes)

app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec))

module.exports = app
