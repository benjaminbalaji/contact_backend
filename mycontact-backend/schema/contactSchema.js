const { mongoose } = require("mongoose");

// this is a structure that how data to be sent to database
const contactDB = new mongoose.Schema({
    // this is for authorization part 
     user_id:{
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "User"
    },
    name: {
        type: String,
        required: true
    },
    number: {
        type: Number,
        required: true
    }
})


// during the export make it into a model
module.exports = mongoose.model("Contact", contactDB);