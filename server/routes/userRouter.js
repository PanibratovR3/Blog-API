const { Router } = require("express");
const userController = require("../controllers/userController");
const verifyToken = require("../middlewares/verifyToken");

const userRouter = Router();

userRouter.get("/auth/verification", verifyToken, userController.verifyUser);

module.exports = userRouter;
