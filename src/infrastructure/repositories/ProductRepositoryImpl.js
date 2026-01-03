const ProductRepository = require("../../domain/repositories/ProductRepository")
const ProductModel = require("../mongo/ProductModel")

class ProductRepositoryImpl extends ProductRepository {
  async create(product) {
    return ProductModel.create(product)
  }

  async findAll() {
    return ProductModel.find()
  }

  async findById(id) {
    return ProductModel.findById(id)
  }
}

module.exports = ProductRepositoryImpl
