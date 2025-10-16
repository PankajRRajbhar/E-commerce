const { CronJob } = require("cron");
const Order = require("../models/order");
const moment = require("moment-timezone");
const { OrderStatus } = require("../enums");
const Product = require("../models/product");


// run it every minute
const job = new CronJob("* * * * *" , async () =>  {
    const fifteenMinutesAgo = moment.utc().subtract(15, "minutes").toDate();
    
    const pendingOrders = await Order.find({ status: OrderStatus.PENDING_PAYMENT, isDeleted: false, createdAt: { "$lte" : fifteenMinutesAgo } });
    console.log("order cancelling::::::::::", pendingOrders)
    for (const order of pendingOrders) {
        console.log("order cancelling::::::::::", order.id)
        order.status = OrderStatus.CANCELLED;
        const items = order.items;
        await Promise.all(
            items.map( item =>
                 Product.updateOne({ _id: item.productId, isDeleted: false }, { $inc: { stock: -item.quantity, reservedStock: -item.quantity }})
            )
        );      
        await order.save();
    }
})

job.start();

module.exports = job;