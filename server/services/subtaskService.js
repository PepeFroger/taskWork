const ApiError = require("../error/ApiError");
const subtaskRepository = require("../repositories/subtaskRepository");

class SubtaskService {
  async createSubtask(data) {
		if (!data) throw ApiError.badRequest("Некоректно введены данные для задачи")
    return await subtaskRepository.create(data);
  }

  async findSubtasks() {}
  async updateSubtask() {}
  async deleteSubtask() {}
}

module.exports = new SubtaskService();
