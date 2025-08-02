require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const cookieParser = require("cookie-parser")
const { allowedCredentials, corsOptions } = require('./src/auth/middeware')

const app = express()

app.use(express.json())
app.use(cookieParser())
app.use(allowedCredentials)
app.use(cors(corsOptions))

// app.use(express.urlencoded({extended: false}))
// app.disable("x-powered-by")

app.use('/auth', require('./src/auth/routes'));
app.use('/user', require('./src/user/routes'));

app.listen(process.env.PORT, async () => {
    await mongoose.connect(process.env.MONGO_URL)
    console.log('DB Connected');
    console.log(`server is running on http://${process.env.HOST}:${process.env.PORT}/`)
})