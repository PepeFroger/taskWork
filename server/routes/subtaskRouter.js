const Router = require("express");
const router = new Router();

router.post("/:taskId", subtaskController.createSubtask);
router.get("/:taskId", subtaskController.getSubtasks);
router.put("/:taskId", subtaskController.updateSubtask);
router.delete("/:taskId", subtaskController.deleteSubtask);

module.exports = router;
