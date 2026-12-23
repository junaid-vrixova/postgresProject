const express = require("express")
require('dotenv').config()
var cors = require("cors")
const { connectDb, connection } = require('./app/config/connection')
const app = express()

const { frontRoutes } = require('./app/routes/frontendRoutes')

const port = process.env.PORT || 4000
require("./app/models/allModels");

// middleware
app.use(cors())

app.use(express.json());
// routes

app.use("/api", frontRoutes)
app.use('/', (req, res) => {
    res.send("<h1>Welcome postgress project</h1>")
})

let scanDB = async () => {
    await connectDb()
    //to create tables to pgadmin
    await connection.sync({alter:true})
    app.listen(port, (req, res) => {
        console.log(`server run on ${port}`)
    })

}

scanDB()