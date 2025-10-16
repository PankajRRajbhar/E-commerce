const router = require("express").Router();
const { validate } = require("express-validation");
const PRODUCT_CONTROLLER = require("../controller/product");
const { Role } = require("../enums");
const { isAuth } = require("../middleware/isAuth");
const PRODUCT_VALIDATION = require("../validation/product");


router.post("/create", isAuth(Role.ADMIN), validate(PRODUCT_VALIDATION.createProduct, { context: true }), PRODUCT_CONTROLLER.createProduct);
router.put("/update/:id", isAuth(Role.ADMIN), validate(PRODUCT_VALIDATION.updateProduct, { context: true }), PRODUCT_CONTROLLER.updateProduct);
router.delete("/delete/:id",isAuth(Role.ADMIN), validate(PRODUCT_VALIDATION.deleteProduct, { context: true }), PRODUCT_CONTROLLER.deleteProduct);   
router.get("/", validate(PRODUCT_VALIDATION.getProduct, { context: true }), PRODUCT_CONTROLLER.getProduct);


module.exports = router;