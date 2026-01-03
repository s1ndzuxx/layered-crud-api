require("dotenv").config()
const app = require("./presentation/app")
const { connectMongo } = require("./infrastructure/mongo/connection")

async function start() {
  await connectMongo()
  app.listen(process.env.PORT)
}

start()
