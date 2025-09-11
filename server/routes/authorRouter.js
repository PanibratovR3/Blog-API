const { Router } = require("express");
const authorController = require("../controllers/authorController");
const verifyToken = require("../middlewares/verifyToken");

const authorRouter = Router();

authorRouter.post("/auth/sign-up", authorController.signUpAuthor);
authorRouter.get(
  "/auth/verification",
  verifyToken,
  authorController.verifyAuthor
);
authorRouter.post("/auth/sign-in", authorController.signInAuthor);
authorRouter.post("/posts", verifyToken, authorController.createPost);
authorRouter.get("/posts", verifyToken, authorController.getAllPostsByAuthorID);
authorRouter.get("/posts/:id", verifyToken, authorController.getPostByID);
authorRouter.put("/posts/:id", verifyToken, authorController.updatePost);
authorRouter.put(
  "/posts/publication/:id",
  verifyToken,
  authorController.publishPost
);
authorRouter.put(
  "/posts/un-publication/:id",
  verifyToken,
  authorController.unpublishPost
);
authorRouter.delete("/posts/:id", verifyToken, authorController.deletePost);
authorRouter.get(
  "/posts/:id/comments",
  verifyToken,
  authorController.getPostWithComments
);
authorRouter.delete(
  "/posts/:postId/comments/:commentId",
  verifyToken,
  authorController.deleteComment
);

module.exports = authorRouter;
