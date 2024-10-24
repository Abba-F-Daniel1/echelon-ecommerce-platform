import express from 'express'
import { verifyToken } from '../utils/verifyUser.js'
import { addproduct, deleteProduct, getproducts, getRelatedProducts, updateProduct } from '../controllers/product.controller.js';

const router = express.Router();

router.post('/add', verifyToken, addproduct);
router.get('/getproducts', getproducts);
router.delete('/deleteproduct/:productId/:userId', verifyToken, deleteProduct);
router.put('/updateproduct/:productId/:userId', verifyToken, updateProduct);
router.get('/getrelatedproducts', getRelatedProducts);

export default router;