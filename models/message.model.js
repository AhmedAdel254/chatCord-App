const mongoose = require('mongoose');
const Schema = mongoose.Schema(
    {
        username: { type: String, required: true },
        room: { type: String, required: true },
        text: { type: String, required: true },
        time: { type: Date, default: Date.now }
    },
    {
        timestamps: true
    }
)
const Message = mongoose.model('Message', Schema);
module.exports = Message;