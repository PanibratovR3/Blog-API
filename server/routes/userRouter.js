const { Router } = require("express");
const userController = require("../controllers/userController");
const verifyToken = require("../middlewares/verifyToken");

const userRouter = Router();

userRouter.get("/auth/verification", verifyToken, userController.verifyUser);
userRouter.post("/auth/sign-up", userController.signUpUser);
userRouter.post("/auth/sign-in", userController.signInUser);
userRouter.get("/posts", verifyToken, userController.getPublishedPosts);
userRouter.get("/posts/:id", userController.getPostById);
userRouter.post(
  "/posts/:id/comments",
  verifyToken,
  userController.createComment
);
module.exports = userRouter;
