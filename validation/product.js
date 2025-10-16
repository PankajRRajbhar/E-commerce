const { Joi } = require("express-validation")
const pagination = require("./pagination")

exports.createProduct = {
    body: Joi.object({
        name: Joi.string().min(3).required(),
        description: Joi.string().required(),
        price: Joi.number().required(), 
        stock: Joi.number().required()
    }).options({ abortEarly: false })
}


exports.updateProduct = {
    params: Joi.object({
        id: Joi.string().pattern(/^[0-9a-fA-F]{24}$/).required(),
    }),
    body: Joi.object({
        name: Joi.string().min(3),
        description: Joi.string(),
        price: Joi.number(), 
        stock: Joi.number()
    }).options({ abortEarly: false })
}


exports.deleteProduct = {
    params: Joi.object({
        id: Joi.string().pattern(/^[0-9a-fA-F]{24}$/).required()
    }).options({ abortEarly: false })
}



exports.getProduct = {
    query: Joi.object({
        ...pagination,
        name: Joi.string()
    }).options({ abortEarly: false })
}
