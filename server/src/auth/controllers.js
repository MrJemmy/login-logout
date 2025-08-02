const User = require('../user/model')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const HTTP_STATUS = require('../utils/httpStatus')

const salt = bcrypt.genSaltSync(10)


const register = async (req, res) => {
    try {
        const { username, password, email } = req.body;

        if (!username || !password || !email) return res.status(HTTP_STATUS.BAD_REQUEST).json({ msg: "Username, Password email are required." })

        const usernameExist = await User.exists({ username: username });
        const emailExist = await User.exists({ email: email });

        if (usernameExist) {
            return res.status(HTTP_STATUS.CONFLICT).json({
                "msg": "this username is allready exist"
            })
        }

        if (emailExist) {
            return res.status(HTTP_STATUS.CONFLICT).json({
                "msg": "this email is allready exist"
            })
        }

        const hashPassword = bcrypt.hashSync(password, salt)

        await User.create({ username: username, password: hashPassword, email: email})

        return res.status(HTTP_STATUS.CREATED).json({
            "msg": "user created succesfully"
        })

    } catch (error) {
        console.error(error)
        return res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({ "msg": "error creating user" })
    }
}


const login = async (req, res) => {
    try {
        const { identifier, password } = req.body;

        if (!identifier || !password) return res.status(HTTP_STATUS.BAD_REQUEST).json({ msg: "Username or Email and Password are required." })

        const user = await User.findOne({ $or: [{ email: identifier }, { username: identifier }] })

        if (!user) return res.status(HTTP_STATUS.UNAUTHORIZED).json({ msg: "User not found" })

        const passOk = bcrypt.compareSync(password, user.password)

        if (!passOk) return res.status(HTTP_STATUS.UNAUTHORIZED).json({ "msg": "login fail, password wrong" })

        let username = user["username"];
        const tokenData = { id: user["_id"], username: username }
        const accessToken = jwt.sign(tokenData, process.env.ACCESS_TOKEN_SECRET, { expiresIn: "5m" })
        const refreshToken = jwt.sign(tokenData, process.env.REFRESH_TOKEN_SECRET, { expiresIn: "1d" })
        // also need to set sameSite : 'None', otherwise frontend did not accepts refresh token as cookie
        // and then they say secure must be true
        res.cookie("jwt", refreshToken, { httpOnly: true, sameSite: "None", secure: true, maxAge: 24 * 60 * 60 * 1000 })
        return res.status(HTTP_STATUS.OK).json({
            "msg": "login succesfully",
            accessToken: accessToken,
            username: username
        })

    } catch (error) {
        console.error(error)
        return res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
            "msg": "Error in user login"
        })
    }
}

const refreshToken = async (req, res) => {

    try {
        console.log("====== refreshToken Called")

        const cookies = req.cookies
        console.log(cookies)

        if (!cookies?.jwt) return res.status(HTTP_STATUS.BAD_REQUEST).json({ msg: "Refresh Token Expired or not found" })

        const refreshToken = cookies.jwt;
        const refreshTokenData = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET)

        const user = await User.findOne({ _id: refreshTokenData["id"] })

        if (!user) return res.status(HTTP_STATUS.BAD_REQUEST).json({ msg: "User not found" })

        if (user.username !== refreshTokenData.username && user._id !== refreshTokenData.id) return res.status(HTTP_STATUS.FORBIDDEN).json({ msg: "Refresh Token is invalid" })

        const tokenData = { id: user["_id"], username: user["username"], }
        const accessToken = jwt.sign(tokenData, process.env.ACCESS_TOKEN_SECRET, { expiresIn: "1m" })
        return res.status(HTTP_STATUS.OK).json({
            msg: "login succesfully",
            accessToken: accessToken
        })
    } catch (error) {
        console.error(error)
        return res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
            "msg": "Error in user refresh token"
        })
    }

}

const logout = async (req, res) => {
    try {
        const cookies = req.cookies
        console.log(cookies)
        if (!cookies?.jwt) return res.status(HTTP_STATUS.FORBIDDEN).json({ msg: "Refresh Token not found" })
        res.clearCookie("jwt", { httpOnly: true, sameSite: "None", secure: true });
        return res.status(HTTP_STATUS.OK).json({
            msg: "user logged out successfully"
        })
    } catch (error) {
        console.error(error)
        return res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
            "msg": "Error in logout"
        })
    }
}

module.exports = {register, login, logout, refreshToken }