const { Schema, default: mongoose } = require("mongoose");
const { OrderStatus } = require("../enums");
const product = require("./product");
const user = require("./user");

module.exports = mongoose.model("order", new Schema({
    userId: { type: Schema.ObjectId, required: true, ref: user},
    items: [{
        productId: { type: Schema.ObjectId, required: true, ref: product},
        quantity: { type: Number, required: true },
        priceAtPurchase: { type: Number, required: true },
    }],
    totalAmount: { type: Number, required: true },
    status: { type: String, required: true, enum: Object.values(OrderStatus) },
    isDeleted: { type: Boolean, required: true, default: false },
}, {  timestamps: true }))