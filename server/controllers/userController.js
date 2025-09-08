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

module.exports = {
  verifyUser,
};
