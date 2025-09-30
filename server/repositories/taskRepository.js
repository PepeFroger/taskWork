const { Task } = require("../models/models");

class TaskRepository {
  async create(data) {
    return await Task.create(data);
  }

  async findAllByUserId(user_id) {
    return await Task.findAll({
      where: {
        user_id: user_id,
      },
    });
  }

  async findByIdAndUserId(id, user_id) {
    return await Task.findOne({
      where: {
        id: id,
        user_id: user_id,
      },
    });
  }

  async findOneTask(id) {
    return await Task.findByPk(id);
  }

  async update(id, data) {
    return await Task.findByPk(id).update(data);
  }
  async delete(id) {
    return await Task.findByPk(id).destroy();
  }
}
module.exports = new TaskRepository();
