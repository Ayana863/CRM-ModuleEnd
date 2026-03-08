const mongoose = require("mongoose")

const customerSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    email: {
        type: String
    },

    phone: {
        type: String
    },

    status: {
        type: String,
        default: "active"
    }

} )

module.exports = mongoose.model("Customer", customerSchema)