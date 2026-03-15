
const express = require("express");
const router = express.Router();

const { createTrip, getAllTrips, bookSeat } = require("../controllers/tripController");

router.post("/create", createTrip);
router.get("/all", getAllTrips);
router.post("/book", bookSeat);

module.exports = router;

