const jwt = require("jsonwebtoken");
const Users = require("../models/user");
const APIError = require("../util/APIError");

exports. isAuth = (role = []) => async(req, res, next) => {
    try {
        let token = req.headers.authorization;
        if(!token || !token.split(" ")[1]) throw new APIError({status: 401, message: "Authentication failed."});
        
        //token validation
        token = token.split(" ")[1];
        try {
            const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
            const isUserexists = await Users.findOne({ email: decodedToken.email });
            if (!isUserexists) throw new APIError({status: 401, message: "Authentication failed."});
            
            //role validation
            if(!role) throw new APIError({status: 401, message: "Authentication failed."});
            if(typeof role === "string") role = [role];
    
            if(!role.includes(isUserexists.role)) throw new APIError({status: 403, message: "Access denied."});
            req.user = isUserexists;

        } catch(err) {
            throw new APIError({status: 401, message: "Authentication failed."});
        }
        return next();
    } catch (error) {
        return next(error);
    }
}
