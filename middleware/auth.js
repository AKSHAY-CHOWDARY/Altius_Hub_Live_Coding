const jwt = require('jsonwebtoken')

function auth(req, res, next) {
  const header = req.headers.authorization || ''
  const parts = header.split(' ')
  if (parts.length !== 2 || parts[0] !== 'Bearer') return res.status(401).json({ message: 'no token' })
  try {
    const decoded = jwt.verify(parts[1], process.env.JWT_SECRET || 'devsecret')
    req.user = decoded
    next()
  } catch (e) {
    return res.status(401).json({ message: 'invalid token' })
  }
}


function requireRole(role) {
  return (req, res, next) => {
    if (!req.user || req.user.role !== role) return res.status(403).json({ message: 'forbidden' })
    next()
  }
}

module.exports = { auth, requireRole }


