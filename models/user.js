const { default: mongoose, Schema } = require("mongoose");
const { Role } = require("../enums");

module.exports = mongoose.model("USER", new Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, },
    role: {
        type: String,
        enum: Object.values(Role),
        default: Role.USER,
    },
    password: String,
    isDeleted: { type: Boolean, required: true, default: false },
}, {  timestamps: true }));

