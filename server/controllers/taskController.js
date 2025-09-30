const ApiError = require("../error/ApiError");
const taskService = require("../services/taskService");

class TaskController {
  async createTask(req, res, next) {
    try {
      await taskService.createTask({
        ...req.body,
        userId: req.user.id,
      });
      return res.status(201).json("Задача создана");
    } catch (e) {
      return next(ApiError.badRequest(e.message));
    }
  }
  async getOneTask(req, res, next) {
    try {
      return res.json(await taskService.getTask(req.params.id, req.user.id));
    } catch (e) {
      return next(ApiError.badRequest(e.message));
    }
  }

  async getAllTask(req, res, next) {
    try {
      return res.json(await taskService.getAllTask(req.user.id));
    } catch (e) {
      return next(ApiError.badRequest(e.message));
    }
  }

  async updateTask(req, res, next) {
    try {
      await taskService.updateTask(req.params.id, req.body);
      return res.status(201).json("Задача обновлена");
    } catch (e) {
      return next(ApiError.badRequest(e.message));
    } 
  }
  async deleteTask(req, res, next) {
    try {
      await taskService.deleteTask(req.params.id);
      return res.status(201).json("Задача удалена");
    } catch (e) {
      return next(ApiError.badRequest(e.message));
    }
  }
}

module.exports = new TaskController();
