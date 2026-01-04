const bcrypt = require("bcrypt")

const { UserRepository } = require("../../domain/repositories/user.repository")
const { SessionRepository } = require("../../domain/repositories/session.repository")
const { authMiddleware } = require("../middleware/authMiddleware")

const userRepository = new UserRepository()
const sessionRepository = new SessionRepository()

function authRoutes(app) {

  app.post("/auth/register", async (req, res) => {
    const { username, password } = req.body

    if (!username || !password) {
      return res.status(400).json({ message: "Username and password required" })
    }

    const existingUser = await userRepository.findByUsername(username)
    if (existingUser) {
      return res.status(409).json({ message: "User already exists" })
    }

    const passwordHash = await bcrypt.hash(password, 10)

    const user = await userRepository.create({
      username,
      passwordHash
    })

    return res.status(201).json({
      id: user._id,
      username: user.username
    })
  })


  app.post("/auth/login", async (req, res) => {
    const { username, password } = req.body

    if (!username || !password) {
      return res.status(400).json({ message: "Username and password required" })
    }

    const user = await userRepository.findByUsername(username)
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" })
    }

    const isValid = await bcrypt.compare(password, user.passwordHash)
    if (!isValid) {
      return res.status(401).json({ message: "Invalid credentials" })
    }

    const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24) // 24 години

    const session = await sessionRepository.create({
      userId: user._id,
      expiresAt
    })

    res.cookie("sessionId", session._id.toString(), {
      httpOnly: true,
      sameSite: "lax"
    })

    return res.json({ message: "Login successful" })
  })


  app.get("/auth/info", authMiddleware, (req, res) => {
    return res.json({
      id: req.user._id,
      username: req.user.username
    })
  })


  app.post("/auth/logout", authMiddleware, async (req, res) => {
    const sessionId = req.cookies.sessionId

    if (sessionId) {
      await sessionRepository.deleteById(sessionId)
    }

    res.clearCookie("sessionId")
    return res.json({ message: "Logout successful" })
  })
}

module.exports = { authRoutes }
