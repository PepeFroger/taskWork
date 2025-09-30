const { User } = require("../models/models");

class UserRepository {
  async findByEmail({ email }) {
    return await User.findOne({ where: { email } });
  }

  async create({ name, email, password }) {
    return await User.create({ name, email, password });
  }

  async findById(id) {
    return await User.findByPk(id);
  }

  async update(id, updateData) {
    return await User.findByPk(id).update(updateData);
  }

  async delete(id) {
    return await User.findByPk(id).destroy();
  }
}

module.exports = new UserRepository();
