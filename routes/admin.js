const router = require("express").Router();

const { validate } = require("express-validation");
const { Role } = require("../enums");
const { isAuth } = require("../middleware/isAuth");
const { getOrders, updateOrderStatus } = require("../validation/admin");
const ADMIN_CONTROLLER = require("../controller/admin");

router.get("/orders", isAuth(Role.ADMIN), validate(getOrders, { context: true }), ADMIN_CONTROLLER.getOrders);
router.patch("/orders/:id", isAuth(Role.ADMIN), validate(updateOrderStatus, { context: true }), ADMIN_CONTROLLER.updateOrderStatus);

module.exports = router;