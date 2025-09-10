const prismaConfig = require("../config/prisma");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config({ quiet: true });

function verifyUser(request, response) {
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

async function signUpUser(request, response) {
  const { firstName, lastName, userName, password } = request.body;
  const existingUser = await prismaConfig.prisma.user.findUnique({
    where: {
      username: userName,
    },
  });
  if (existingUser !== null) {
    response.json({
      errorMessage: "New user already exists.",
    });
  } else {
    const hashedPassword = await bcrypt.hash(password, 10);
    await prismaConfig.prisma.user.create({
      data: {
        firstName: firstName,
        lastName: lastName,
        username: userName,
        password: hashedPassword,
        status: prismaConfig.Status.USER,
      },
    });
    response.json({
      message: "Success!",
    });
  }
}

async function signInUser(request, response) {
  const { userName, password } = request.body;
  const user = await prismaConfig.prisma.user.findUnique({
    where: {
      username: userName,
    },
  });
  if (!user) {
    return response.json({ errorMessage: "Username does not exist!" });
  }
  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    return response.json({ errorMessage: "Incorrect password!" });
  }
  const isUser = user.status === prismaConfig.Status.USER;
  if (!isUser) {
    return response.json({ errorMessage: "You are not a user!" });
  }
  jwt.sign(
    { user },
    process.env.TOKEN_SECRET_KEY,
    { expiresIn: "3h" },
    (error, token) => {
      response.json({ token });
    }
  );
}

async function getPublishedPosts(request, response) {
  jwt.verify(
    request.token,
    process.env.TOKEN_SECRET_KEY,
    async (error, authData) => {
      if (error) {
        response.json({
          message: "Access denied due to expired token.",
        });
      } else {
        const publishedPosts = await prismaConfig.prisma.post.findMany({
          where: {
            publishedFlag: true,
          },
          include: {
            author: true,
          },
        });
        response.json({
          publishedPosts,
        });
      }
    }
  );
}

async function getPostById(request, response) {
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
  response.json({ post, comments });
}

async function createComment(request, response) {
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
        const { text } = request.body;
        const user = authData.user;
        console.log("ID of post: ", id);
        console.log("ID of author of comment (user): ", user.id);
        console.log("Text of comment: ", text);
        console.log("User: ", user);
        // await prismaConfig.prisma.comment.create({
        //   data: {
        //     text: text,
        //     authorId: Number(user.id),
        //     postId: Number(id)
        //   }
        // })
        response.json({
          message: "Posting new comment...",
        });
      }
    }
  );
}

module.exports = {
  verifyUser,
  signUpUser,
  signInUser,
  getPublishedPosts,
  getPostById,
  createComment,
};
