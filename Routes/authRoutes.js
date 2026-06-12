// Create Login Route

const express = require("express");
const router = express.Router();

const {
    login
} = require("../Controllers/authControllers");

//Protected Route
router.post(
     "/login",
     login
);
module.exports = router;