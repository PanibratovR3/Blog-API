const express = require("express");
const jwt = require("jsonwebtoken");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

const PORT = 5000;

app.get("/api", (request, response) => {
  response.json({
    message: "Test.",
  });
});

app.listen(PORT, () => console.log(`Server is listening on port ${PORT}`));
