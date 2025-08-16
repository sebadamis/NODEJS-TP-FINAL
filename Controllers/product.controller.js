import Product from "../models/productModel.js"
import product_service from "../services/product.services.js"

class ProductController {
    async getAllProducts(req, resp){
        const productos = await product_service.getAllProducts()

        return resp.json({
            message: 'Productos obtenidos exitosamente',
            data: {
                products: productos
            }
        })
    }

    async getProductsById(req, resp){
        
        const product_id = req.params.product_id
        const producto = await product_service.getProductsById(product_id)
        

        return resp.json({
            message: 'Producto encontrado',
            data: {
                products: producto
            }
        })
        
    }
    async createProduct(req, resp){
        
        const new_product = new Product(req.body);
        const producto_nuevo = await new_product.save()
        await product_service.createProduct(new_product)

        return resp.json({
            message: 'Producto nuevo creado OK',
            data: {
                products: producto_nuevo
            }
        })
    }
    async updateProductById(req, resp){
        
        const product_id = req.params.product_id
        const new_product_data = req.body
        await product_service.updateProductById(product_id)
        const product = await Product.findByIdAndUpdate(
            product_id, 
            new_product_data, 
            {new: true}
        )

        return resp.json({
            message: 'Producto Actualizado',
            data: {
                products: product
            }
        })


    }
    async deleteProductById(req, resp){
        const product_id = req.params.product_id
        await product_service.deleteProductById(product_id)
        const borrarProd = await Product.findByIdAndDelete(product_id)

        return resp.json({
            message: 'Producto Borrado',
            data: {
                products: borrarProd
            }
        })
    }

    getInstructionsForProduct(req, resp){
        const instructions = {
            title: 'Como crear un Producto?',
            body: `
                <p>Para crear un PRODUCTO te recomendamos pensar en un nombre, precio, descripcion, categoria, imagen y luego dar click al boton de crear el PRODUCTO</p>
            `
        }
        return resp.json(instructions)
    }
}

const product_controller = new ProductController

export default product_controller