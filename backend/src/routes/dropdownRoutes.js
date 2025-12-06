const express = require("express");
const router = express.Router();
const { getDropdowns } = require("../controllers/dropdownController");

router.get("/all", getDropdowns);

module.exports = router;
