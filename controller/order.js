const { connection } = require("mongoose");
const crypto = require("crypto");
const Cart = require("../models/cart");
const Product = require("../models/product");
const Order = require("../models/order");
const APIError = require("../util/APIError");
const { OrderStatus } = require("../enums");
const Payment = require("../models/payment");
const { sendOrderConfirmationQueue, queueName } = require("../queue/sendOrderConfirmation");


exports.checkout = async (req, res, next) => {
    try {
        const { user } = req;

        const cart = await Cart.findOne({ userId: user._id, isDeleted: false }).lean();
        if(!cart || !cart.items?.length) throw new APIError({ status: 404, message: "Cart is empty." })

        const cartItems = cart.items;
        let totalAmount = 0;
        //validate the products
        const products = await Promise.all(cartItems.map(async item => {
            const isProductExists = await Product.findOne({ _id: item.productId, isDeleted: false });
            if (!isProductExists) throw new APIError({ status: 422, message: "Invalid product." });
            if (isProductExists.stock < item.quantity || isProductExists.reservedStock + item.quantity > isProductExists.stock) throw new APIError({ status: 422, message: `Insufficient stock for item ${isProductExists.name}.` });

            item.priceAtPurchase = isProductExists.price;
            totalAmount += isProductExists.price * item.quantity;
            isProductExists.reservedStock += item.quantity;
            return isProductExists;
        }));

        //atomic transaction related to stock subtraction and order creation
        await connection.transaction(async session => {
            const orderPayload = {
                userId: user._id,
                items: cartItems,
                totalAmount: +totalAmount.toFixed(2),
                status: OrderStatus.PENDING_PAYMENT
            };

            await Order.create([orderPayload], { session });
            
            //add to reservered quantity
            products.map(el => el.save({ session }));
            
            // remove the old cart and create a new cart
            // keeping the old cart to keep the history cart items
            await Cart.updateOne({ _id: cart._id }, { isDeleted: true }, { session });
            await Cart.create([{ userId: user._id }], { session });
            // throw new APIError({ status:20, message: "Order failed!" })
            session.commitTransaction();
        });

        return res.send({ status: 200, message: "Order created successfully" });
    } catch (error) {
        next(error);
    }
}

exports.pay = async (req, res, next) => {
    try {
        const { params, user } = req;
        const { body: payload } = req;

        const isOrderExists = await Order.findOne({ _id: params.id, isDeleted: false, status: OrderStatus.PENDING_PAYMENT });
        if (!isOrderExists) throw new APIError({ status: 404, message: "Invalid order." });
        
       await connection.transaction(async session => {
            await Promise.all(
                isOrderExists.items.map( item => 
                    Product.updateOne({ _id: item.productId, isDeleted: false }, { $inc: { stock: -item.quantity, reservedStock: -item.quantity }}, { session })
                )
            );
            isOrderExists.status = OrderStatus.PAID;
            await isOrderExists.save({ session});

            await Payment.create([{ 
                orderId: isOrderExists._id,
                amount: isOrderExists.totalAmount,
                status: payload.status,
                transactionId: crypto.randomUUID(),
            }], { session });
            
            session.commitTransaction();
        })

        //  queue send email 
        await sendOrderConfirmationQueue.add(queueName,{ orderId: isOrderExists._id, status: payload.status, email: user.email });
        return res.send({ status: 200, message: "Order paid successfully" });
        
    } catch (error) {
        next(error);
    }
}

exports.getOrders = async (req, res, next) => { 
    try {
        const { user } = req;
        const { page=1, perPage=10, sortBy="createdAt", sortOrder="desc" } = req.query;
        const count = await Order.countDocuments({ userId: user._id, isDeleted: false });
        const pages = Math.ceil(count / perPage);

        const orders = await Order.find({ userId: user._id, isDeleted: false })
            .populate({ path: "items.productId",  select: ["name", "description", "price", "stock"]})
            .sort({ [sortBy]: sortOrder })
            .skip((page - 1) * perPage)
            .limit(perPage);
        
        res.send({ status: 200, message: "Orders fetched successfully", data: orders, pages: pages, count: count })
    } catch (error) {
        next(error);
    }
}

exports.getOrder = async (req, res, next) => {  
    try {
        const { params } = req;
        const { user } = req;
        const order = await Order.findOne({ _id: params.id, isDeleted: false, userId: user._id })
                            .populate({ path: "items.productId",  select: ["name", "description", "price", "stock"] })
  
        
        res.send({ status: 200, message: "Order fetched successfully", data: order })
    } catch (error) {
        next(error);
    }
}