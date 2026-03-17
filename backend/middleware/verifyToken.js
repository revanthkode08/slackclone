import jwt from "jsonwebtoken"

export const verifyToken = (req, res, next) => {
  try {

    const token = req.cookies.token

    if (!token) {
      return res.status(401).json({
        message: "Unauthorized"
      })
    }

    const decoded = jwt.verify(token, process.env.SECRET_KEY || process.env.JWT_SECRET)

    req.userId = decoded.userId

    next()

  } catch (error) {
    res.status(401).json({
      message: "Invalid token"
    })
  }
}