const APIError = require("../util/APIError");
const User = require("../models/user");
const bcrypt = require('bcrypt');
const Jwt = require("jsonwebtoken");


exports.signup = async (req, res, next) => {
    try {
        const { body: payload } = req;
        const isUserExists = await User.findOne({ email: payload.email, isDeleted: false });
        if (isUserExists) throw new APIError({ status: 422, message: "User already exists" });

        payload.password = bcrypt.hashSync(payload.password, 10);
        
        await User.create(payload);
        return res.send({ status: 200, message: "User registered" });
    } catch (error) {
        next(error);
    }
}


exports.signin = async (req, res, next) => {
    try {
        const { body: payload } = req;

        const isUserExists = await User.findOne({ email: payload.email, isDeleted: false });
        if (!isUserExists || !bcrypt.compareSync(payload.password, isUserExists.password))
            throw new APIError({ status: 422, message: "Invalid credentials" });

        const token = Jwt.sign({ email: payload.email, role: isUserExists.role }, process.env.JWT_SECRET);
        return res.send({ message: "Logged in", status: 200, data: { token, userId: isUserExists._id }});
    } catch (error) {
        next(error);
    }
}
