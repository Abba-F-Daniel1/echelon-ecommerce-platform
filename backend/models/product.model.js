import mongoose from "mongoose";

const productSchema = new mongoose.Schema({   
    userId: {
        type: String,
        required: true,
    },
    name: { 
        type: String, 
        required: true 
    },
    category: {
        type: String,
        required: true,
    },
    price: { 
        type: Number, 
        required: true 
    },
    description: { 
        type: String, 
        required: true 
    },
    color: { 
        type: String, 
        required: true 
    },
    size: { 
        type: String, 
        required: true 
    },
    tag: {
        type: String,
        required: true,
    },
    stockQuantity: { 
        type: Number, 
        required: true 
    },
    brand: { 
        type: String, 
        required: true 
    },
    status: {
        type: String,
        required: true,
    },
    discount: { 
        type: Number, 
        default: 0 
    }, // Discount in percentage
    discountPercentage: {
        type: Number,
        required: true,
    },
    feature: {
        type: String,
        required: true,
    },
    images: [{ 
        type: String 
    }], // Array of image URLs
}, { timestamps: true });

const Product = mongoose.model('Product', productSchema);

export default Product;