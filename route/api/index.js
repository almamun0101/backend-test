const express = require("express")
const auth = require("./auth")
const product = require("./product")

const _ = express.Router()

_.use(auth )
_.use(product)
module.exports = _;