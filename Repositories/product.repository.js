import Product from "../models/productModel.js"

class ProductRepository {

    async createProduct (nombre,precio,descripcion,categoria,imagen){
    const new_product = new Product({nombre,precio,descripcion,categoria,imagen})
    await new_product.save()
    }

    async  getAllProducts () {
        const products = await Product.find()
        return products
    }

    async  getProductById (product_id) {
        const product_found = await Product.findById(product_id)
        return product_found
    }

    async  updateProductById (product_id, new_product_data){
        const product = await Product.findByIdAndUpdate(
            product_id, 
            new_product_data, 
            {new: true}
        )
        // console.log(product)
        return product
    }

    async  deleteProductById (product_id){
        await Product.findByIdAndDelete(product_id)
    }

    async getInstructionsForProduct(req, resp){
        const instructions = {
            title: 'Como crear un Producto?',
            body: `
                <p>Para crear una tarea recomendamos pensar en un titulo y luego dar click al boton de crear tarea</p>
            `
        }
        return resp.json(instructions)
    }
}

const product_repository = new ProductRepository()

export default product_repository