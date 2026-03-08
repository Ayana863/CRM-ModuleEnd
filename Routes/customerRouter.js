const express = require("express")
const customerRouter = express.Router()
const authMiddleware = require("../Middleware/Token")
const { createCustomer, getCustomers, updateCustomer, deleteCustomer } = require("../Controller/customerController")



customerRouter.post("/", authMiddleware, createCustomer)
customerRouter.get("/", authMiddleware, getCustomers)
customerRouter.patch("/:id", authMiddleware, updateCustomer)
customerRouter.delete("/:id", authMiddleware, deleteCustomer)

module.exports = customerRouter