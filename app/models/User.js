const { DataTypes } = require("sequelize")
const { connection } = require("../config/connection")


const User = connection.define('User', 
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        
        },
        userName: {
            type: DataTypes.STRING,
            allowNull: false
        },
        userEmail: {
            type: DataTypes.STRING,
            Unique: true,
            allowNull: false
        },
        phoneNumber: {
            type: DataTypes.STRING,
            allowNull: false
        },
        message: {
            type: DataTypes.TEXT,
            allowNull: false
        }
    },

    {
        tableName: 'tbl_users',
        timestamps: true
    }

)
module.exports = { User } 