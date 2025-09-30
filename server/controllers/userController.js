const userService = require("../services/userService");
const ApiError = require("../error/ApiError");

class UserController {
  async registration(req, res, next) {
    try {
      const { name, email, password } = req.body;
      await userService.registration(name, email, password);
      return res.status(201).json("Успешная регистрация");
    } catch (e) {
      return next(ApiError.badRequest(e.message));
    }
  }

  async login(req, res, next) {
    try {
      const { email, password } = req.body;
      await userService.login(email, password);
      return res.status(201).json("Успешный вход");
    } catch (e) {
      return next(ApiError.badRequest(e.message));
    }
  }

  async getProfile(req, res, next) {
    try {
      const user = await userService.getProfile(req.user.id);
      return res.json(user);
    } catch (e) {
      return next(ApiError.badRequest(e.message));
    }
  }

  async updateProfile(req, res, next) {
    try {
      const updatedUser = await userService.updateProfile(req.user.id, req.body);
      return res.json(updatedUser);
    } catch (e) {
      return next(ApiError.internal(e.message));
    }
  }

  async deleteProfile(req, res, next) {
    try {
      await userService.deleteProfile(req.user.id);
      return res.json({ message: "Пользователь удален успешно" });
    } catch (e) {
      return next(ApiError.internal(e.message));
    }
  }
}

module.exports = new UserController();
