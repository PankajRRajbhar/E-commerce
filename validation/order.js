const { Joi } = require("express-validation");
const { OrderStatus, PaymentStatus } = require("../enums");
const pagination = require("./pagination");


exports.pay = {
    params: Joi.object({
        id: Joi.string().pattern(/^[0-9a-fA-F]{24}$/).required(),
    }),

    body: Joi.object({
        status: Joi.string().valid(...Object.values(PaymentStatus)).required()
    })
}

exports.getOrders = {
    query: Joi.object({
        ...pagination
    }).options({ abortEarly: false })
}


exports.getOrder = {
    params: Joi.object({
        id: Joi.string().pattern(/^[0-9a-fA-F]{24}$/).required()
    })
}