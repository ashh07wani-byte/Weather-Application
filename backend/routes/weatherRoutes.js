const express = require ("express");

const router = express.Router();

const { getWeather } = require("../controllers/weatherController")

// get the weather data

router.get("/", getWeather);

module.exports = router;