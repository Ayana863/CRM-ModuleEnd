const Customer = require("../Model/customerSchema")

// create customer
const createCustomer = async (req, res) => {

    try {

        const customer = new Customer(req.body)

        await customer.save()

        res.status(201).json({
            success: true,
            message: "Customer created successfully",
            customer
        })

    } catch (error) {

        res.status(500).json({
            success: false,
            message: "Server error"
        })
    }
}
// get all customers 
const getCustomers = async (req, res) => {

    const customers = await Customer.find()

    res.json({
        success: true,
        customers
    })
}
// update customer
const updateCustomer = async (req, res) => {

    const { id } = req.params

    const updatedCustomer = await Customer.findByIdAndUpdate(
        id,
        req.body,
        { new: true }
    )

    res.json({
        success: true,
        updatedCustomer
    })
}

// delete customer
const deleteCustomer = async (req, res) => {

    const { id } = req.params

    await Customer.findByIdAndDelete(id)

    res.json({
        success: true,
        message: "Customer deleted"
    })
}
module.exports = { createCustomer, getCustomers, updateCustomer, deleteCustomer }