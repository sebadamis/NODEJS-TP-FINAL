import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema(
    {
        nombre: {
            type: String
        },
        precio: {
            type: String
        },
        descripcion: {
            type: String
        },
        categoria: {
            type: String
        },
        imagen: {
            type: String
        }
    }
)

const Product = mongoose.model('product', ProductSchema)

export default Product
