const { default: mongoose, Schema } = require("mongoose");

module.exports = mongoose.model("product", new Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    stock: { type: Number, required: true },
    reservedStock: { type: Number, required: true, default: 0 },
    isDeleted: { type: Boolean, required: true, default: false },
}, {  timestamps: true }));

