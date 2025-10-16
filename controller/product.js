const Product = require("../models/product");
const APIError = require("../util/APIError");


exports.createProduct =async (req, res, next) =>  {
    try {
        const { body: payload } = req;

        const isProductExists =await Product.findOne({ name: payload.name, isDeleted: false });
        if (isProductExists) throw new APIError({ status: 422, message: "Product already exists" });

        const cretedProduct = await Product.create(payload);
        return res.send({ status: 200, message: "Product created", data: cretedProduct});        
    } catch (error) {
        next(error);
    }
}


exports.updateProduct =async (req, res, next) =>  {
    try {
        const { body: payload, params } = req;

        if(payload.name) {
            const isDuplicateProduct =await Product.findOne({ name: payload.name, isDeleted: false });
            if (isDuplicateProduct) throw new APIError({ status: 422, message: "Product with given name already exists" });
        }

        const isProductExists = await Product.findOne({ _id: params.id, isDeleted: false });
        if (!isProductExists) throw new APIError({ status: 404, message: "Invalid product." });

        await isProductExists.updateOne(payload);

        return res.send({ status: 200, message: "Product updated successfully." });        
    } catch (error) {
        next(error);
    }
}


exports.deleteProduct =async (req, res, next) =>  {
    try {
        const { params } = req;

        const isProductExists = await Product.findOne({ _id: params.id, isDeleted: false });
        if (!isProductExists) throw new APIError({ status: 404, message: "Invalid product." });

       await Product.updateOne({  _id: params.id},{ isDeleted: true });

        return res.send({ status: 200, message: "Product deleted successfully." });
    } catch (error) {
        next(error);
    }
}


exports.getProduct =async (req, res, next) =>  {
    try {
        const { sort_by="createdAt", sort_order="desc", page=1, per_page=10, name } = req.query;

        const productCount = await Product.countDocuments({ isDeleted: false, ...(name && { name: new RegExp(name, 'i') }) });
        const products = await Product.find({ isDeleted: false, ...(name && { name: new RegExp(name, 'i') }) })
            .select(["name", "description", "price", "stock"])
            .sort({ [sort_by]: sort_order })
            .skip((page - 1) * per_page)
            .limit(per_page);

        const pages = Math.ceil(productCount / per_page);
        return res.send({ status: 200, message: "Product fetched successfully.", data: products, pages, count: productCount })
    }
    catch (error) {
        next(error);
    }
}

