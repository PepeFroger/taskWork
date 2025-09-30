const userRepository = require("../repositories/userRepository");
const ApiError = require("../error/ApiError");
const bcrypt = require("bcrypt");

class UserService {
  async registration(name, email, password) {
    if (!email || !password)
      throw ApiError.badRequest("Email и пароль обязательны");

    const existUser = await userRepository.findByEmail({ email });
    if (existUser)
      throw ApiError.badRequest("Пользователь с таким email уже существует");
    const hashPassword = await bcrypt.hash(password, 10);
    return await userRepository.create({ name, email, password: hashPassword });
  }

  async login(email, password) {
    const user = await userRepository.findByEmail({ email });
    if (!user) throw ApiError.internal("Неверный email или пароль");

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) throw ApiError.badRequest("Неверный email или пароль");

    const token = jwt.generateToken(user.id, user.email);
    return { user: { id: user.id, email: user.email }, token };
  }

  async getProfile(id) {
    const user = await userRepository.findById(id);
    if (!user) throw ApiError.badRequest("Пользователь не найден");
    return user;
  }

  async updateProfile(id, updateData) {
    const user = await userRepository.findById(id);
    if (!user) throw ApiError.badRequest("Пользователь не найден");
    if (!updateData)
      throw ApiError.badRequest("Некоректные данные для обновления");
    return await userRepository.update(id, updateData);
  }

  async deleteProfile(id) {
    const user = await userRepository.findById(id);
    if (!user) throw ApiError.badRequest("Пользователь не найден");
    return await userRepository.delete(id);
  }
}

module.exports = new UserService();
