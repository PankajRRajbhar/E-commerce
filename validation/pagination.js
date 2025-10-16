const { Joi } = require("express-validation");

module.exports = {
    page: Joi.number().min(1).default(1),
    perPage: Joi.number().min(1).max(100).default(10),
    sortBy: Joi.string().default("createdAt"),
    sortOrder: Joi.string().valid("asc", "desc").default("desc")
}
