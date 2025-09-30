const Router = require("express");
const userController = require("../controllers/userController");
const authMiddleware = require("../middlewares/authMiddleware");
const router = new Router();

router.post("/registration", userController.registration);
router.post("/login", userController.login);

router.use(authMiddleware);

router.get("/profile", userController.getProfile);
router.put("/profile", userController.updateProfile);
router.delete("/profile", userController.deleteProfile);

module.exports = router;
