const express = require("express");
const router = express.Router();

const reservation = require("../controller/reservation");

router.post("/send", reservation.sendReservation);


module.exports = router;