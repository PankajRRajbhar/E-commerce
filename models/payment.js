const { Schema, default: mongoose} = require("mongoose");
const { PaymentStatus } = require("../enums");

module.exports = mongoose.model("Order", new Schema({
    orderId: { type: Schema.ObjectId, required: true },
    transactionId: { type: Schema.Types.UUID, required: true },
    amount: { type: Number, required: true },
    status: { type: String, required: true, enum: Object.values(PaymentStatus)},
    isDeleted: { type: Boolean, required: true, default: false },
}, {  timestamps: true }));
