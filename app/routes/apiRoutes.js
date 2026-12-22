const express = require('express')
const apiRoutes = express.Router()
const { createUser, getUser, deleteUser, updateUser } = require('../controller/userController')

apiRoutes.post('/create-user', createUser)
apiRoutes.get('/view-user', getUser)
apiRoutes.delete('/delete-user/:id', deleteUser)
apiRoutes.put('/update-user/:id', updateUser)

module.exports = { apiRoutes }