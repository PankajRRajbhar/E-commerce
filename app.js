require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const APIError = require("./util/APIError");
require("./cron/releaseStock")

const app = express();
app.use(express.json());
app.use(cors());




app.use(require("./routes"))


// global error handling
app.use((req, res, next) => {
    throw new APIError({ status: 404, message: "Not found", data: [] });
})

app.use((err, req, res, next) => {
    if (err.name === "ValidationError") {
        const errors = [...(err.details?.body || []), ...(err.details?.query || []), ...(err.details?.params || [])];
        res.send({ success: false, status: 422, message: err.message, data: errors.map(e => e.message) });
        return;
    } else if(err instanceof APIError){
        res.send({ success: false, status: err.status, message: err.message, data: err.data });
        return;
    }
    console.log(err);
    res.send({ success: false, status: 500, message: "Internal server error", data: [] });
})

 
mongoose.connect(`${process.env.MONGODB_URI}/${process.env.DATABASE}`, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() =>{
    console.log("Connected to MongoDB")
    app.listen(process.env.PORT, () => {
        console.log(`Server is running on port ${process.env.PORT}`);
    });

})
.catch((err) => console.error("Could not connect to MongoDB", err));




