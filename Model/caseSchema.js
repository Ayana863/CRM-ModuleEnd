const mongoose = require("mongoose")

const caseSchema = new mongoose.Schema({

    customer_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Customer"
    },

    assigned_to: {
        type: String
    },

    priority: {
        type: String,
        enum: ["Low", "Medium", "High"],
        default: "Low"
    },

    status: {
        type: String,
        default: "Open"
    }

}, { timestamps: true })

module.exports = mongoose.model("Case", caseSchema)