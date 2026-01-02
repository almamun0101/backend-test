const express = require("express");
const {loginControler} = require("../../controllers/authcontroler");
const _ = express.Router()


_.get("/login", loginControler)


module.exports = _;