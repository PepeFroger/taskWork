//TODO Расписать get push pull и тд запросы
const Router = require("express");
const router = new Router();

router.post("/requests");
router.get("/requests");
router.get("/analytics/:friendId");
router.patch("/requests/:id");
router.get("/");

router.delete("/:friendId");

module.exports = router;
