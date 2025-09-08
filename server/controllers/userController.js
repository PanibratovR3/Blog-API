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

module.exports = {
  verifyUser,
  signUpUser,
};
