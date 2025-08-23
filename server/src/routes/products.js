import { Router } from 'express';
// import mongoose from 'mongoose';
// import Product from '../models/Product.js';
import { addNewProduct, fetchProducts, productById } from '../controllers/product.js';

const router = Router();

router.post("/addNewProduct", addNewProduct)
router.get("/fetchProducts", fetchProducts)
router.get("/fetchProductById/:id", productById)

export default router;