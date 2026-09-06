const express = require("express");

const router = express.Router();

const {
  protect,
} = require("../middleware/authMiddleware");

const {
  adminOnly,
} = require("../middleware/adminMiddleware");

const {
  getLogs,
} = require("../controllers/adminLog.controller");

router.get(
  "/logs",
  protect,
  adminOnly,
  getLogs
);

module.exports = router;