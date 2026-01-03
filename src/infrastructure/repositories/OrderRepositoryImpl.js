const OrderRepository = require("../../domain/repositories/OrderRepository")
const OrderModel = require("../mongo/OrderModel")

class OrderRepositoryImpl extends OrderRepository {
  async create(order) {
    return OrderModel.create(order)
  }

  async findAll() {
    return OrderModel.find()
  }

  async findById(id) {
    return OrderModel.findById(id)
  }
}

module.exports = OrderRepositoryImpl
