import { errorHandler } from "../utils/error.js"
import Product from "../models/product.model.js";

export const addproduct = async (req, res, next) => {

    if (!req.user.isAdmin) {
        return next(errorHandler(403, 'You are not allowed to add a product'));
    }

    if (!req.body.name || !req.body.category) {
        return next(errorHandler(400, 'Please provide all the required fields'));
    }

    // const slug = req.body.name
    //     .split(' ')
    //     .join('-')
    //     .toLowerCase()
    //     .replace(/[^a-zA-Z0-9-]/g, '');

    const newProduct = new Product({
        ...req.body,
        userId: req.user.id,
    });

    try {
        const savedProduct = await newProduct.save();
        res.status(201).json(savedProduct);

    } catch (error) {
        next(error);
    }
}

export const getproducts = async (req, res, next) => {
    try {
        const startIndex = parseInt(req.query.startIndex) || 0;
        const limit = parseInt(req.query.limit) || 9;
        const sortDirection = req.query.order === 'asc' ? 1 : -1;
        const products = await Product.find({
            ...(req.query.userId && { userId: req.query.userId }),
            ...(req.query.category && { category: req.query.category }),
            ...(req.query.slug && { slug: req.query.slug }),
            ...(req.query.productId && { _id: req.query.productId }),
            ...(req.query.searchTerm && {
                $or: [
                    { title: { $regex: req.query.searchTerm, $options: 'i' } },
                    { content: { $regex: req.query.searchTerm, $options: 'i' } },
                ],
            }),
    }).sort({ updatedAt: sortDirection }).skip(startIndex).limit(limit);

    const totalProducts = await Product.countDocuments();

    const now = new Date();

    const oneMonthAgo = new Date(
        now.getFullYear(),
        now.getMonth() - 1,
        now.getDate()
    );

    const lastMonthProducts = await Product.countDocuments({
        createdAt: { $gte: oneMonthAgo },
    });
    
    res.status(200).json({
        products,
        totalProducts,
        lastMonthProducts,
    });
    
    } catch (error) {
        next(error);
    }
}

export const deleteProduct = async (req, res, next) => {
    if (!req.user.isAdmin || req.user.id !== req.params.userId) {
        return next(errorHandler(403, 'You are not allowed to delete this product'));
    }

    try {
        await Product.findByIdAndDelete(req.params.productId);
        res.status(200).json('The product has been deleted')
    } catch (error) {
        next(error);
    }
}

export const updateProduct = async (req, res, next) => {
    if (!req.user.isAdmin || req.user.id !== req.params.userId) {
        next(errorHandler(403, 'You are not allowed to update this product'));
    }

    try {
        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.ProductId,

            {
                $set: {
                    title: req.body.title,
                    content: req.body.content,
                    category: req.body.category,
                    image: req.body.image,

                }}, { new: true })
                res.status(200).json(updatedProduct);

    } catch (error) {
        next(error);
    }
}

export const getRelatedProducts = async (req, res, next) => {
    const { category, slug } = req.query;

    try {
        const relatedProducts = await Product.find({
            category: category,
            slug: { $ne: slug }, // Exclude the current product by slug
        }).limit(5); // Limit to 4 related products or however you want to display

        res.status(200).json({
            products: relatedProducts
        });

    } catch (error) {
        next(error);
    }
};