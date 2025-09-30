const ApiError = require("../error/ApiError");
const taskRepository = require("../repositories/taskRepository");

class TaskService {
  async createTask(data) {
    if (!data)
      throw ApiError.badRequest(
        "Введены некоректные данные для создания задачи"
      );
    return await taskRepository.create({ ...data, createDate: new Date() });
  }
  async getTask(taskId, userId) {
    return await taskRepository.findByIdAndUserId(taskId, userId);
  }

  async getAllTask(userId) {
    return await taskRepository.findAllByUserId(userId);
  }

  async updateTask(taskId, data) {
    if (!taskRepository.findOneTask(taskId))
      throw ApiError.badRequest("Задача не найдена");
    if (!data) throw ApiError.badRequest("Некоректные введенны данные");
    return await taskRepository.update(taskId, data);
  }

  async deleteTask(taskId) {
    if (!taskRepository.findOneTask(taskId))
      throw ApiError.badRequest("Задача не найдена");
    return await taskRepository.delete(taskId);
  }
}

module.exports = new TaskService();
