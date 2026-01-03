class CreateOrder {
  constructor(orderRepository) {
    this.orderRepository = orderRepository
  }

  async execute(data) {
    return this.orderRepository.create(data)
  }
}

module.exports = CreateOrder
