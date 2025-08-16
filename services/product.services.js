import product_repository from "../Repositories/product.repository.js"

class ProductService {


    async getAllProducts(){
        return await product_repository.getAllProducts()
    }

    async getProductsById(product_id){
        return await product_repository.getProductById(product_id)
    }

    async createProduct(){
        return await product_repository.createProduct()
    }

    async updateProductById(){
        return await product_repository.updateProductById()
    }

    async deleteProductById(){
        return await product_repository.deleteProductById()
    }

    async getInstructionsForProduct(){
        return await product_repository.getInstructionsForProduct()
    }
}

const product_service = new ProductService

export default product_service