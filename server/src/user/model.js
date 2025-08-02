const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, "Please provide unique Username"],
        unique: [true, "Username Exist"]
    },
    password: {
        type: String,
        unique: false
    },
    email: {
        type: String,
        unique: [true, "Email Exist"],
        match: [/\S+@\S+\.\S+/, 'Invalid email format']
    }
}, {
    timestamps: true,
    versionKey: false
})

userSchema.virtual('id').get(function () {
    return this._id.toString(); // or this._id.valueOf() for a number
});

const User = mongoose.model('User', userSchema)

module.exports = User