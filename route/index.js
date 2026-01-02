const express = require("express")
const api = require("./api")
const _ = express.Router()
const env_api = process.env.BASE_URL

_.use(env_api, api)

module.exports = _;