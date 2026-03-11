const mongoose = require('mongoose');

const userSchema = mongoose.Schema({
    username:{
        type: String,
        required: [true, "Please add the User Name"]
    },

    email:{
        type: String,
        required: [true, "Please add the User Email"],
        unique: [true, "Email address is already taken"]
    },

    password:{
        type: String,
        requried:  [true, "Please add the User Password"]
    }
},
{
    timestamps: true
})

module.exports = mongoose.model("userDB", userSchema)