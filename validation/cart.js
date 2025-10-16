const { Joi } = require("express-validation")



exports.addToCart = {
    body: Joi.object({
        items: Joi.array().items( 
            Joi.object({
                productId: Joi.string().pattern(/^[0-9a-fA-F]{24}$/).required(),
                quantity: Joi.number().min(1).required()
            }).options({ abortEarly: false })
        ).min(1).required()
    })
}


exports.removeFromCart = {
    params: Joi.object({
        id: Joi.string().pattern(/^[0-9a-fA-F]{24}$/).required()
    })
}