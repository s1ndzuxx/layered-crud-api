class CreateProduct {
  constructor(productRepository) {
    this.productRepository = productRepository
  }

  async execute(data) {
    return this.productRepository.create(data)
  }
}

module.exports = CreateProduct
