const express = require("express")
const OrderRepositoryImpl = require("../../infrastructure/repositories/OrderRepositoryImpl")
const CreateOrder = require("../../application/use_cases/CreateOrder")

const router = express.Router()

const repo = new OrderRepositoryImpl()
const createOrder = new CreateOrder(repo)

router.post("/", async (req, res) => {
  const result = await createOrder.execute(req.body)
  res.json(result)
})

router.get("/", async (req, res) => {
  const result = await repo.findAll()
  res.json(result)
})

module.exports = router
