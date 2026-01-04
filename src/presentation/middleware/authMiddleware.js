const { SessionRepository } = require("../../domain/repositories/session.repository")
const { UserRepository } = require("../../domain/repositories/user.repository")

const sessionRepository = new SessionRepository()
const userRepository = new UserRepository()

async function authMiddleware(req, res, next) {
  const sessionId = req.cookies.sessionId

  if (!sessionId) {
    return res.status(401).json({ message: "Unauthorized" })
  }

  const session = await sessionRepository.findById(sessionId)
  if (!session) {
    return res.status(401).json({ message: "Unauthorized" })
  }

  const user = await userRepository.findById(session.userId)
  if (!user) {
    return res.status(401).json({ message: "Unauthorized" })
  }

  req.user = user
  next()
}

module.exports = { authMiddleware }
