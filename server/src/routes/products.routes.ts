import { Router, Request, Response } from 'express'
import { createProduct, getProduct, getProducts, searchProduct } from '../controllers/products.controller';

const router = Router()

router.get('/', getProducts);
router.get('/:id', getProduct)
router.get('/search', searchProduct)
router.post('/', createProduct)

export default router