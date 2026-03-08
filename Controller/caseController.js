const Case = require("../Model/caseSchema")

const createCase = async (req, res) => {

    try {

        const newCase = new Case(req.body)

        await newCase.save()

        res.status(201).json({
            success: true,
            message: "Case created",
            newCase
        })

    } catch (error) {

        res.status(500).json({
            success: false,
            message: "Server error"
        })
    }
}
// get case
const getCases = async (req, res) => {

    const cases = await Case.find()
        .populate("customer_id")
        .populate("assigned_to")

    res.json({
        success: true,
        cases
    })
}
// update case
const updateCase = async (req, res) => {

    const { id } = req.params

    const updatedCase = await Case.findByIdAndUpdate(
        id,
        req.body,
        { new: true }
    )

    res.json({
        success: true,
        updatedCase
    })
}
// delete
const deleteCase = async (req, res) => {

    const { id } = req.params

    await Case.findByIdAndDelete(id)

    res.json({
        success: true,
        message: "Case deleted"
    })
}
module.exports = { createCase, getCases, updateCase, deleteCase }