const User = require('../Model/authSchema')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')
const userRegister = async (req, res) => {
    const { name, email, password, role } = req.body
    try {
        const existingUser = await User.findOne({ email })
        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "user already existing"
            })
        }

        // password hashing
        const saltRounds = 10
        bcrypt.hash(password, saltRounds, async (err, hash) => {
            if (err) {
                return res.status(500).json({ err: err.message })
            }
            // new user
            const NewUser = new User({ name, email, password: hash, role })
            await NewUser.save()
            return res.status(200).json({
                success: true,
                message: "Register successfully"
            })

        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "server error"
        })
    }

}


// login

const userLogin = async (req, res) => {

    const { email, password } = req.body

    try {

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password is required"
            })
        }

        // check user
        const existingUser = await User.findOne({ email })

        if (!existingUser) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            })
        }

        // password validation
        const isValidPassword = await bcrypt.compare(password, existingUser.password)

        if (!isValidPassword) {
            return res.status(401).json({
                success: false,
                message: "Password is invalid"
            })
        }

        // create token
        const token = jwt.sign(
            // payload
            {
                id: existingUser._id,
                email: existingUser.email,
                role: existingUser.role
            },
            // secret key
            process.env.JWT_SECRET

        )

        res.status(200).json({
            success: true,
            message: "Login successful",
            token
        })

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}
module.exports = { userRegister, userLogin }