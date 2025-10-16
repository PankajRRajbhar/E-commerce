const { default: mongoose, Schema } = require("mongoose");
const product = require("./product");

module.exports = mongoose.model("Cart", new Schema({
  userId: { type: Schema.Types.ObjectId, required: true, ref: "User" },
  items: [{
    productId: { type: Schema.Types.ObjectId, required: true, ref: product },
    quantity: { type: Number, required: true, default: 1 }
  }],
  isDeleted: { type: Boolean, required: true, default: false }
}, { timestamps: true }));