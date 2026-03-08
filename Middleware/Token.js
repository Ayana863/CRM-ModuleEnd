const jwt = require("jsonwebtoken")

const authMiddleware = (req, res, next) => {

    try {

        const authHeader = req.headers.authorization

        if (!authHeader) {
            return res.status(401).json({
                success: false,
                message: "Token required"
            })
        }

        const token = authHeader.split(" ")[1]

        const verifiedToken = jwt.verify(token, process.env.JWT_SECRET)

        req.user = verifiedToken

        next()

    } catch (error) {

        return res.status(401).json({
            success: false,
            message: "Invalid token"
        })
    }
}

module.exports = authMiddleware