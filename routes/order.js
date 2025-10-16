const router = require("express").Router();

const { validate } = require("express-validation");
const { Role } = require("../enums");
const { isAuth } = require("../middleware/isAuth");
const ORDER_VALIDATION = require("../validation/order");
const ORDER_CONTROLLER = require("../controller/order");

router.post("/checkout", isAuth(Role.USER), ORDER_CONTROLLER.checkout);
router.post("/:id/pay", isAuth(Role.USER), validate(ORDER_VALIDATION.pay, { context: true }), ORDER_CONTROLLER.pay);
router.get("/", isAuth(Role.USER), validate(ORDER_VALIDATION.getOrders, { context: true }), ORDER_CONTROLLER.getOrders);
router.get("/:id", isAuth(Role.USER),  validate(ORDER_VALIDATION.getOrder, { context: true }), ORDER_CONTROLLER.getOrder);

module.exports = router;