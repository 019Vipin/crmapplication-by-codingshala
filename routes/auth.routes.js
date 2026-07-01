const express = require("express");
const route = express.Router();
const authController = require("../controllers/auth.controller");
const verifyUserReqBody = require("../middlewares/verifyUserreqBody");

route.post(
    "/auth/signup",
    verifyUserReqBody.validateUserReqBody,
    authController.signup
);

module.exports = route;