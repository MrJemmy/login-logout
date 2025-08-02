const HTTP_STATUS = require("../utils/httpStatus")

const home = (req, res) => {
    try {
        return res.status(HTTP_STATUS.OK).json({msg: "home page"})
    } catch (error) {
        console.log(error)
        return res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({msg: "internal server error"})
    }
    
}

module.exports = {home}