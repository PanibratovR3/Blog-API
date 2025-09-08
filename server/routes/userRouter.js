const { Router } = require("express");
const userController = require("../controllers/userController");
const verifyToken = require("../middlewares/verifyToken");

const userRouter = Router();

userRouter.get("/auth/verification", verifyToken, userController.verifyUser);
userRouter.post("/auth/sign-up", userController.signUpUser);

module.exports = userRouter;
