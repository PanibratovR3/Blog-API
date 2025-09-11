const prismaConfig = require("../config/prisma");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config({ quiet: true });

async function signUpAuthor(request, response) {
  const { firstName, lastName, userName, password } = request.body;
  const hashedPassword = await bcrypt.hash(password, 10);
  const existingAuthor = await prismaConfig.prisma.user.findUnique({
    where: {
      username: userName,
      status: prismaConfig.Status.AUTHOR,
    },
  });
  if (existingAuthor !== null) {
    response.json({
      error: "New author with username already exists.",
    });
  } else {
    await prismaConfig.prisma.user.create({
      data: {
        firstName: firstName,
        lastName: lastName,
        username: userName,
        password: hashedPassword,
        status: prismaConfig.Status.AUTHOR,
      },
    });
    response.json({
      message: "Success!",
    });
  }
}

function verifyAuthor(request, response) {
  jwt.verify(request.token, process.env.TOKEN_SECRET_KEY, (error, authData) => {
    if (error) {
      response.json({
        message: "Access denied due to expired token.",
      });
    } else {
      response.json({
        user: authData.user,
      });
    }
  });
}

async function signInAuthor(request, response) {
  const { userName, password } = request.body;
  const user = await prismaConfig.prisma.user.findUnique({
    where: {
      username: userName,
    },
  });
  if (!user) {
    return response.json({ error: "Username does not exist." });
  }
  const matchPassword = await bcrypt.compare(password, user.password);
  if (!matchPassword) {
    return response.json({ error: "Incorrect password." });
  }
  const matchStatus = user.status === prismaConfig.Status.AUTHOR;
  if (!matchStatus) {
    return response.json({ error: "You are not an author." });
  }
  jwt.sign(
    { user },
    process.env.TOKEN_SECRET_KEY,
    { expiresIn: "3h" },
    (error, token) => {
      response.json({
        token,
      });
    }
  );
}

async function createPost(request, response) {
  jwt.verify(
    request.token,
    process.env.TOKEN_SECRET_KEY,
    async (error, authData) => {
      if (error) {
        response.json({
          errorMessage: "Access denied due to expired token.",
        });
      } else {
        const user = authData.user;
        const { title, text } = request.body;
        await prismaConfig.prisma.post.create({
          data: {
            title: title,
            text: text,
            authorId: user.id,
          },
        });
        response.json({ message: "Success!" });
      }
    }
  );
}

async function getAllPostsByAuthorID(request, response) {
  jwt.verify(
    request.token,
    process.env.TOKEN_SECRET_KEY,
    async (error, authData) => {
      if (error) {
        response.json({
          message: "Access denied due to expired token.",
        });
      } else {
        const user = authData.user;
        const posts = await prismaConfig.prisma.post.findMany({
          where: {
            authorId: user.id,
          },
        });
        response.json({
          authorPosts: posts,
        });
      }
    }
  );
}

async function getPostByID(request, response) {
  jwt.verify(
    request.token,
    process.env.TOKEN_SECRET_KEY,
    async (error, authData) => {
      if (error) {
        response.json({
          message: "Access denied due to expired token.",
        });
      } else {
        const { id } = request.params;
        const post = await prismaConfig.prisma.post.findUnique({
          where: {
            id: Number(id),
          },
        });
        response.json({
          authorPost: post,
        });
      }
    }
  );
}

async function updatePost(request, response) {
  jwt.verify(
    request.token,
    process.env.TOKEN_SECRET_KEY,
    async (error, authData) => {
      if (error) {
        response.json({
          errorMessage: "Access denied due to expired token.",
        });
      } else {
        const { id } = request.params;
        const { title, text } = request.body;
        await prismaConfig.prisma.post.update({
          data: {
            title: title,
            text: text,
            dateOfModification: new Date(),
          },
          where: {
            id: Number(id),
          },
        });
        response.json({ message: "Success!" });
      }
    }
  );
}

async function publishPost(request, response) {
  jwt.verify(
    request.token,
    process.env.TOKEN_SECRET_KEY,
    async (error, authData) => {
      if (error) {
        response.json({
          errorMessage: "Access denied due to expired token.",
        });
      } else {
        const { id } = request.params;
        await prismaConfig.prisma.post.update({
          data: {
            publishedFlag: true,
            dateOfPublishing: new Date(),
          },
          where: {
            id: Number(id),
          },
        });
        response.json({
          message: "Success!",
        });
      }
    }
  );
}

async function unpublishPost(request, response) {
  jwt.verify(
    request.token,
    process.env.TOKEN_SECRET_KEY,
    async (error, authData) => {
      if (error) {
        response.json({ errorMessage: "Access denied due to expired token." });
      } else {
        const { id } = request.params;
        await prismaConfig.prisma.post.update({
          data: {
            publishedFlag: false,
          },
          where: {
            id: Number(id),
          },
        });
        response.json({
          message: "Success!",
        });
      }
    }
  );
}

async function deletePost(request, response) {
  jwt.verify(
    request.token,
    process.env.TOKEN_SECRET_KEY,
    async (error, authData) => {
      if (error) {
        response.json({
          errorMessage: "Access denied due to expired token.",
        });
      } else {
        const { id } = request.params;
        await prismaConfig.prisma.comment.deleteMany({
          where: {
            postId: Number(id),
          },
        });
        await prismaConfig.prisma.post.delete({
          where: {
            id: Number(id),
          },
        });
        response.json({
          message: "Success.",
        });
      }
    }
  );
}

async function getPostWithComments(request, response) {
  jwt.verify(
    request.token,
    process.env.TOKEN_SECRET_KEY,
    async (error, authData) => {
      if (error) {
        response.json({
          errorMessage: "Access denied due to expired token.",
        });
      } else {
        const { id } = request.params;
        const post = await prismaConfig.prisma.post.findUnique({
          where: {
            id: Number(id),
          },
          include: {
            author: true,
          },
        });
        const comments = await prismaConfig.prisma.comment.findMany({
          where: {
            postId: Number(id),
          },
          include: {
            author: true,
          },
        });
        response.json({
          post,
          comments,
        });
      }
    }
  );
}

async function deleteComment(request, response) {
  jwt.verify(
    request.token,
    process.env.TOKEN_SECRET_KEY,
    async (error, authData) => {
      if (error) {
        response.json({ errorMessage: "Access denied due to expired token." });
      } else {
        const { commentId, postId } = request.params;
        await prismaConfig.prisma.comment.delete({
          where: {
            id: Number(commentId),
            postId: Number(postId),
          },
        });
        response.json({ message: "Success" });
      }
    }
  );
}

module.exports = {
  signUpAuthor,
  verifyAuthor,
  signInAuthor,
  createPost,
  getAllPostsByAuthorID,
  getPostByID,
  updatePost,
  publishPost,
  unpublishPost,
  deletePost,
  getPostWithComments,
  deleteComment,
};
