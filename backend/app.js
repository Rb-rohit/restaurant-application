const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const dbConnection = require("./database/dbConnection.js");
const { errorMiddleware } = require("./error/error.js");
const reservationRouter = require("./routes/reservationRoute.js");

dotenv.config({ path: "./config/config.env" });

const app = express();

app.use(cors({
    origin: [process.env.FRONTEND_URL],
    methods: ["POST"],
    credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/reservation", reservationRouter);

dbConnection();

app.use(errorMiddleware);

module.exports = app;
