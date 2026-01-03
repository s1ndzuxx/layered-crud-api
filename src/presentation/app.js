const express = require("express")

const userRoutes = require("./routes/userRoutes")
const productRoutes = require("./routes/productRoutes")
const orderRoutes = require("./routes/orderRoutes")

const { swaggerUi, swaggerSpec } = require("./swagger")

const app = express()

app.use(express.json())

// Routes
app.use("/users", userRoutes)
app.use("/products", productRoutes)
app.use("/orders", orderRoutes)

// Swagger docs
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec))

module.exports = app
