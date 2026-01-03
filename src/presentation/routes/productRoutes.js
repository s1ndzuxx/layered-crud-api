const express = require("express")
const ProductRepositoryImpl = require("../../infrastructure/repositories/ProductRepositoryImpl")
const CreateProduct = require("../../application/use_cases/CreateProduct")

const router = express.Router()

const repo = new ProductRepositoryImpl()
const createProduct = new CreateProduct(repo)

router.post("/", async (req, res) => {
  const result = await createProduct.execute(req.body)
  res.json(result)
})

router.get("/", async (req, res) => {
  const result = await repo.findAll()
  res.json(result)
})

module.exports = router
