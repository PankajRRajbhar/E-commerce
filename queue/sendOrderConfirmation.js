
const { Queue, Worker } =  require('bullmq');
let connection =  {
    host: process.env.REDIS_HOST,
    port: process.env.REDIS_PORT
}

// Create a new connection in every instance
const queueName = "sendOrderConfirmation";
const sendOrderConfirmationQueue = new Queue(queueName, { connection });



const worker = new Worker('sendOrderConfirmation', async (job)=> {
    console.log(`Email of order status ${job.data.status} has been sent on ${job.data.email}`);
}, {connection});

worker.on("completed", () => console.log("Job completed"));
worker.on("failed", console.log);
worker.on("error", console.log);


exports.sendOrderConfirmationQueue = sendOrderConfirmationQueue;
exports.worker = worker;
exports.queueName = queueName;

