const { Joi } = require("express-validation");
const { Role } = require("../enums");


exports.signin = {
    body: Joi.object({
        email: Joi.string().email().required(),
        password: Joi.string().required()
    }).options({ abortEarly: false })
}


exports.signup = {
   body: Joi.object({
        name: Joi.string().required(),
        email: Joi.string().email().required(),
        password: Joi.string().required(),
        role: Joi.string().valid(...Object.values(Role)).required()
    }).options({ abortEarly: false })
}
