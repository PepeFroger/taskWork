const ApiError = require("../error/ApiError");
const jwt = require("../utils/jwt");

module.exports = function (res, req, next) {
  try {
    const authHeader = req.header.authorization;
    if (!authHeader) throw ApiError.unauthoritation("Токен не представлен");

    const token = authHeader.split(" ")[1];
    if (!token) throw ApiError.unauthoritation("Не верный формат токена");

    const decoded = jwt.verifyToken(token);
    req.user = decoded;
    next();
  } catch (e) {
    next(ApiError.unauthoritation("Недействительный токен"));
  }
};
