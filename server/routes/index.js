const Router = require("express");
const router = new Router();
const userRouter = require("./userRouter");
const friendRouter = require("./friendRouter");
const taskRouter = require("./taskRouter");
const subtaskRouter = require("./subtaskRouter");
const analiticRouter = require("./analiticRouter");

router.use("/user", userRouter);
router.use("/friend", friendRouter);
router.use("/task", taskRouter);
router.use("/subtask", subtaskRouter);
router.use("/analitic", analiticRouter);

module.exports = router;
