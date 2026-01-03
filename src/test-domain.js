const User = require("./domain/entities/User")
const Product = require("./domain/entities/Product")
const Order = require("./domain/entities/Order")

const user = new User("u1", "Ivan", "ivan@test.com")
const product1 = new Product("p1", "Phone", 1000)
const product2 = new Product("p2", "Laptop", 2000)

const order = new Order("o1", user.id, [product1.id, product2.id])

console.log(user)
console.log(product1)
console.log(order)
