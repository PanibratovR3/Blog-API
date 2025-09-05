const express = require("express");
const cors = require("cors");
const authorRouter = require("./routes/authorRouter");
require("dotenv").config({ quiet: true });

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use("/api/author/", authorRouter);
const PORT = 5000;

app.listen(PORT, () => console.log(`Server is listening on port ${PORT}`));
