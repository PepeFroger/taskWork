require("dotenv").config();
const express = require("express");
const cors = require("cors");
const sequelize = require("./db");
const models = require("./models/models");
const errorHeandler = require("./middlewares/ErrorHeadlingMiddleware");

const PORT = process.env.PORT || 6000;

const app = express();

app.use(cors());
app.use(express.json);

app.use(errorHeandler);

const start = async () => {
  try {
    await sequelize.sync();
    await sequelize.authenticate();
    app.listen(PORT, () => console.log(`server start on port ${PORT}`));
  } catch (e) {
    console.log("server error", e);
  }
};

start();
