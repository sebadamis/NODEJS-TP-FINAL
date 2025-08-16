import express from 'express'
import product_controller from '../Controllers/product.controller.js'



const product_router = express.Router()


product_router.get(
    '/',
    product_controller.getAllProducts
)

product_router.get(
    "/instructions",
    product_controller.getInstructionsForProduct
)

product_router.get(
    '/:product_id', 
    product_controller.getProductsById
)

product_router.post(
    '/',
    product_controller.createProduct
)

product_router.put(
    '/:product_id',
    product_controller.updateProductById
)

product_router.delete(
    '/', 
    product_controller.deleteProductById
)



export default product_router