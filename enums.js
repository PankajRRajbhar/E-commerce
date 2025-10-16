exports.OrderStatus = Object.freeze({
  PENDING_PAYMENT: "pending_payment",
  PAID: "paid",
  SHIPPED: "shipped",
  DELIVERED: "delivered",
  CANCELLED: "cancelled",
});

exports.PaymentStatus = Object.freeze({
  SUCCESS: "success",
  FAILED: "failed",
});

exports.Role = Object.freeze({
  USER: "user",
  ADMIN: "admin",
});