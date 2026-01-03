const swaggerJSDoc = require("swagger-jsdoc")
const swaggerUi = require("swagger-ui-express")

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Layered CRUD API",
      version: "1.0.0",
      description: "REST API documentation"
    },
    servers: [
      {
        url: "http://localhost:3000"
      }
    ]
  },
  apis: ["./src/presentation/routes/*.js"]
}

const swaggerSpec = swaggerJSDoc(options)

module.exports = {
  swaggerUi,
  swaggerSpec
}
