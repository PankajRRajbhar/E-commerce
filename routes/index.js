const router = require("express").Router();


router.use("/admin", require("./admin"));
router.use("/cart", require("./cart"));
router.use("/order", require("./order"));
router.use("/product", require("./product"));
router.use("/auth", require("./auth"));


module.exports = router;