const { Sequelize } = require("sequelize")

let connection = new Sequelize(
    process.env.DB_Database,
    process.env.DB_Username,
    process.env.DB_Password,
    {
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        dialect: "postgres",
        logging: false //optional
    }
  
)

let connectDb = async () =>{
    await connection.authenticate()
    .then(() => {
        console.log("DB Connect")
    })
    .catch((error) =>{
        console.log(error.message)
    })
}

module.exports = { connection, connectDb }