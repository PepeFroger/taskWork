const { Subtask } = require("../models/models");

class SubtaskRepository {
  async create(data) {
    return await Subtask.create(data);
  }
	
  async findAllById(taskId) {
    return await Subtask.findAll({
      where: {
        taskId: taskId,
      },
    });
  }

  async update(id, data) {
    return await Subtask.findByPk(id).update(data);
  }

  async delete(id) {
    return await Subtask.findByPk(id).destroy();
  }
}

module.exports = new SubtaskRepository();
