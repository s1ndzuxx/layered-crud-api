require("dotenv").config()
const { connectMongo } = require("./infrastructure/mongo/connection")

const UserRepositoryImpl = require("./infrastructure/repositories/UserRepositoryImpl")
const ProductRepositoryImpl = require("./infrastructure/repositories/ProductRepositoryImpl")
