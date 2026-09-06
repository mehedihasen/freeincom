
const express = require("express");
const router = express.Router();

const {
  callback,
} = require("../controllers/offerwallController");

// Generic Callback Route
router.post("/callback", callback);

module.exports = router;

