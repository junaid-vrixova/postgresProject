
const { Router } = require("express")
const frontRoutes = Router();
const { apiRoutes } = require("./apiRoutes")

frontRoutes.use('/web', apiRoutes)

module.exports =  { frontRoutes }

