const express = require("express");
const jwt = require("jsonwebtoken");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const app = express();
const { PrismaClient, Status } = require("./generated/prisma");
const prisma = new PrismaClient();
require("dotenv").config({ quiet: true });
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

const PORT = 5000;

function verifyToken(request, response, next) {
  const bearerHeader = request.headers["authorization"];
  if (typeof bearerHeader !== "undefined") {
    const bearer = bearerHeader.split(" ");
    const bearerToken = bearer[1];
    request.token = bearerToken;
    next();
  } else {
    response.sendStatus(403);
  }
}

app.get("/api", (request, response) => {
  response.json({
    message: "Test.",
  });
});

app.post("/api/author/auth/sign-up/", async (request, response) => {
  const { firstName, lastName, userName, password } = request.body;
  const hashedPassword = await bcrypt.hash(password, 10);
  const existingAuthor = await prisma.user.findUnique({
    where: {
      username: userName,
      status: Status.AUTHOR,
    },
  });
  if (existingAuthor !== null) {
    response.json({
      error: "New author with username already exists.",
    });
  } else {
    await prisma.user.create({
      data: {
        firstName: firstName,
        lastName: lastName,
        username: userName,
        password: hashedPassword,
        status: Status.AUTHOR,
      },
    });
    response.json({
      message: "Success!",
    });
  }
});

app.get("/api/author/auth/verification", verifyToken, (request, response) => {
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
});

app.post("/api/author/auth/sign-in", async (request, response) => {
  const { userName, password } = request.body;
  const user = await prisma.user.findUnique({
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
  const matchStatus = user.status === Status.AUTHOR;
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
});

app.post("/api/author/posts", verifyToken, async (request, response) => {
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
        await prisma.post.create({
          data: {
            title: title,
            text: text,
            authorId: user.id,
          },
        });
        response.json({ message: "Success..." });
      }
    }
  );
});

app.get("/api/author/posts", verifyToken, async (request, response) => {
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
        const posts = await prisma.post.findMany({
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
});

app.get("/api/author/posts/:id", verifyToken, async (request, response) => {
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
        const post = await prisma.post.findUnique({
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
});

app.put("/api/author/posts/:id", verifyToken, async (request, response) => {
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
        await prisma.post.update({
          data: {
            title: title,
            text: text,
            dateOfModification: new Date(),
          },
          where: {
            id: Number(id),
          },
        });
        response.json({ message: "Success." });
      }
    }
  );
});

app.put(
  "/api/author/posts/publication/:id",
  verifyToken,
  async (request, response) => {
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
          await prisma.post.update({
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
);

app.delete("/api/author/posts/:id", verifyToken, async (request, response) => {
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
        await prisma.comment.deleteMany({
          where: {
            postId: Number(id),
          },
        });
        await prisma.post.delete({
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
});

app.listen(PORT, () => console.log(`Server is listening on port ${PORT}`));
