const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Task Manager API",
      version: "1.0.0",
      description: "Advanced Backend API with Authentication & Role-Based Access"
    },
    servers: [
      {
        url: "http://localhost:5000/api/v1"
      }
    ],
    components: {
  securitySchemes: {
    cookieAuth: {
      type: "apiKey",
      in: "cookie",
      name: "token"
    }
  }
}
  },
  apis: ["./routes/*.js"]
};

const specs = swaggerJsdoc(options);

module.exports = specs;