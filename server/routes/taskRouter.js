const taskController = require("../controllers/taskController");
const authMiddleware = require("../middlewares/authMiddleware");
const Router = require("express");
const router = new Router();

router.use(authMiddleware);

router.post("/", taskController.createTask);
router.get("/", taskController.getAllTask);
router.get("/:id", taskController.getOneTask);
router.put("/:id", taskController.updateTask);
router.delete("/:id", taskController.deleteTask);


module.exports = router;
