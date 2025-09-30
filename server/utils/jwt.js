const jwt = require("jsonwebtoken");

module.exports = {
  generateToken(id, email) {
    return jwt.sign({ id, email }, process.env.JWT_SECRET, {
      expiresIn: "24h",
    });
  },
  verifyToken(token) {
    return jwt.verify(token, process.env.JWT_SECRET);
  },
};
