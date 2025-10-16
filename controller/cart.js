const Product = require("../models/product");
const Cart = require("../models/cart");
const APIError = require("../util/APIError");


exports.addToCart = async (req, res, next) => {
    try {
        const { body: payload, user } = req;
        const { items=[] } = payload;

        //validate the products
        await Promise.all(items.map(async item => {
            const isProductExists = await Product.findOne({ _id: item.productId, isDeleted: false });
            if (!isProductExists) throw new APIError({ status: 422, message: "Invalid product." });
        }));

        const usersCart = await Cart.findOne({ userId: user._id, isDeleted: false }).lean();
        let cartItems = usersCart?.items || [];
        const missingItems = cartItems.filter(el=> !items.find(item => item.productId.toString() === el.productId.toString()));
        cartItems = [ ...missingItems, ...items]
        

        //add the or update the cart
        await Cart.findOneAndUpdate({ userId: user._id, isDeleted: false },  { userId: user._id, items: cartItems }, { upsert: true })
        res.send({ status: 200, message: "Items added to cart" })
    } catch (error) {
        next(error);
    }

}


exports.removeFromCart = async (req, res, next) => {
    try {
        const { params, user } = req;

        const isCartItemsExists = await Cart.findOne({ userId: user._id, isDeleted: false });
        if (!isCartItemsExists) throw new APIError({ status: 404, message: "Invalid cart item." });
        
        const cartItems = isCartItemsExists.items.filter(item => item.productId.toString() !== params.id);
        
        await isCartItemsExists.updateOne({ items: cartItems });
        return res.send({ status: 200, message: "Item removed from cart" });
        
    } catch (error) {
        next(error)
    }
}



exports.getCart = async (req, res, next) => {
    try {
        const { user } = req;

        const cartItems = await Cart.findOne({ userId: user._id, isDeleted: false })
                            .select(["items","userId"]);
                            // .populate({ path: "items.productId",  select: ["name", "description", "price", "stock"]});
                         
        return res.send({ status: 200, message: "Cart fetched successfully", data: cartItems });
    } catch (error) {
        next(error)
    }
}