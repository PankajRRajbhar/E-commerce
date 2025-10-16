const router = require("express").Router();
const { validate } = require("express-validation")
const { signin, signup } = require("../validation/auth")
const AUTH_CONTROLLER = require("../controller/auth")


router.post("/signin", validate(signin, { context: true }), AUTH_CONTROLLER.signin);
router.post("/signup", validate(signup , { context: true }), AUTH_CONTROLLER.signup);

module.exports = router;