
const express = require("express");
const router = express.Router();

const { createEnquiry } = require("../controllers/enquiryController");

// POST - Create new enquiry
router.post("/", createEnquiry);

module.exports = router;
