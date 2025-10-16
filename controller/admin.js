
const Order = require("../models/order");
const APIError = require("../util/APIError");




exports.getOrders = async (req, res, next) => {
    try {
        const { user } = req;
        const { page=1, perPage=10, sortBy="createdAt", sortOrder="desc" } = req.query;

        const dbQuery = { 
            ...(req.query.status && { status: req.query.status }),
            ...(req.query.orderId && { _id: req.query.orderId }),
            ...(req.query.userId && { userId: req.query.userId }),
            isDeleted: false 
        };

        const count = await Order.countDocuments(dbQuery);
        const pages = Math.ceil(count / perPage);
        const orders = await Order.find(dbQuery).populate({ path: "items.productId",  select: ["name", "description", "price", "stock"]})
            .populate({ path: "userId",  select: ["name", "email"]})
            .sort({ [sortBy]: sortOrder })
            .skip((page - 1) * perPage)
            .limit(perPage);

        return res.send({ status: 200, message: "Orders fetched successfully", data: orders, page: pages, count: count });

    } catch(error) {
        next(error);
    }
}


exports.updateOrderStatus = async (req, res, next) => {
    try {
        const { params } = req;

        const order = await Order.findOne({ _id: params.id, isDeleted: false, status: "PAID"});
        if (!order) throw new APIError({ status: 404, message: "Invalid order." });

        await order.updateOne({ status: req.body.status }); 
        return res.send({ status: 200, message: "Order status updated successfully" });

    } catch(error) {
        next(error);
    }
}