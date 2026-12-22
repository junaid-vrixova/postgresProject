
const { User } = require("../models/User");

let createUser = async (req, res) => {
   //res.send("hii")

    try {
     

        const { userName, userEmail, phoneNumber, message } = req.body
        let insertedRecords = await User.create({ userName, userEmail, phoneNumber, message })
        if(!insertedRecords){
            res.status(404).json({
                success: false,
                message: "User Not Created!"
            })
        }
        res.status(201).json({
            success: true,
            message: "User Created Successfully",
            data: insertedRecords
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal Error",
            error: error.message
        })
    }
}

const getUser = async (req, res) => {
       
        try {
             const getData = await User.findAll()
             if(getData.length === 0){
                res.status(404).json({
                    success: false,
                    message: "User Not Available!"
                })
             }

            res.status(200).json({
                success: true,
                message: "User Fetched Successfully",
                data: getData
            })
             

        } catch (error) {
            res.status(500).json({
                success: false,
                message: "Internal Error",
                error: error.message
            })
        }
}

const deleteUser = async (req, res) => {
    try {
        let {id} = req.params
        const del = await User.destroy({
            where: {id}
        })
        if(!del){
            res.status(404).json({
                success: false,
                message: "User Not Available!"
            })
        }
          res.status(200).json({
                success: true,
                message: "User Delete Successfully"
            })
        
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal Error",
            error: error.message
        })
    }
}

let updateUser = async (req, res) => {
    try {
       // let { id } = req.params
        const { userName, userEmail, phoneNumber, message } = req.body
        let updateRec = await User.update(
    { userName, userEmail, phoneNumber, message },
    {
            where: req.params
        }
)

        if(!updateRec){
            res.status(404).json({
                success: false,
                message: "User Not Available!"
            })
        }
        res.status(200).json({
            success: true,
            message: "User Updated Successfully"
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal Error",
            error: error.message
        })
    }
}

module.exports = { createUser, getUser, deleteUser, updateUser }