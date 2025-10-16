const router = require("express").Router();
const { validate } = require("express-validation");
const CART_CONTROLLER = require("../controller/cart");
const CART_VALIDATION = require("../validation/cart");
const { Role } = require("../enums");
const { isAuth } = require("../middleware/isAuth");

router.post("/items", isAuth(Role.USER), validate(CART_VALIDATION.addToCart, { context: true }), CART_CONTROLLER.addToCart);
router.delete("/item/:id", isAuth(Role.USER), validate(CART_VALIDATION.removeFromCart, { context: true }), CART_CONTROLLER.removeFromCart);
router.get("/", isAuth(Role.USER), CART_CONTROLLER.getCart);

module.exports = router;