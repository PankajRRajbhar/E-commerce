const { Joi } = require("express-validation");
const { OrderStatus } = require("../enums");
const pagination = require("./pagination");


exports.updateOrderStatus= {
    body: Joi.object({
        status: Joi.string().valid(OrderStatus.SHIPPED, OrderStatus.DELIVERED).required()
    }).options({ abortEarly: false })
}

exports.getOrders = {
    query: Joi.object({
        status: Joi.string().valid(...Object.values(OrderStatus)),
        orderId: Joi.string().pattern(/^[0-9a-fA-F]{24}$/),
        userId: Joi.string().pattern(/^[0-9a-fA-F]{24}$/),
        ...pagination
    }).options({ abortEarly: false })
}