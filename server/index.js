const express = require("express");
const jwt = require("jsonwebtoken");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const app = express();
const { PrismaClient, Status } = require("./generated/prisma");
const prisma = new PrismaClient();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

const PORT = 5000;

app.get("/api", (request, response) => {
  response.json({
    message: "Test.",
  });
});

app.post("/api/author/auth/sign-up/", async (request, response) => {
  const { firstName, lastName, username, password } = request.body;
  const hashedPassword = await bcrypt.hash(password, (salt = 10));
  const existingAuthors = await prisma.user.findMany({
    where: {
      username: username,
      password: hashedPassword,
      status: Status.AUTHOR,
    },
  });
  if (existingAuthors.length !== 0) {
    response.json({
      error: "New author with username and password already exists.",
    });
  } else {
    response.json({
      message: "Signing up...",
    });
  }
});

app.listen(PORT, () => console.log(`Server is listening on port ${PORT}`));
