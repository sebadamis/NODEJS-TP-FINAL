import express from 'express';
import connectToMongoDB from './database.config.js';
import product_router from './Routes/product.route.js';
import dotenv from "dotenv";

dotenv.config();


const app = express()

app.use(express.json())

connectToMongoDB()

app.use('/api/products', product_router)



const getAllProducts = () => {
    return products
}

const getProductsById = (product_id) => {
    
    return products.find((product) => {
        return Number(product.id) === Number(product_id)
    })
}

app.get('/products', (req, resp) => {
    const products = getAllProducts()
    const response_to_send = {
        message: "productos obtenidos OK!",
        data: {
            product: products
        }
    }
    return resp.json(response_to_send)
})


app.get('/products/:product_id', (req, resp) => {
    const product_id = req.params.product_id

    const product_found = getProductById(product_id)

    if(!product_found){
        return resp.json({
            message: 'Producto NO encontrado!'
        })
    }
    return resp.json({
        message: 'Producto encontrado',
        data: {
            product: product_found
        }
    })
})

app.post('/products', (req, resp) => {
    const product_nombre = req.body.nombre
    const product_precio = req.body.precio
    const product_descripcion = req.body.descripcion
    const product_categoria = req.body.categoria
    const product_imagen = req.body.imagen

    const new_product = {
        id: products.length + 1,
        nombre: product_nombre,
        precio: product_precio,
        descripcion: product_descripcion,
        categoria: product_categoria,
        imagen: product_imagen
    }

    products.push(new_product)

    resp.json({
        message:'Producto creado OK!',
        data: {
            product: getAllProducts()
        }
    })
})




app.listen(8080, () => {
    console.log('SERVER WATCH - PORT: ' + 8080)
})

// createProduct("prod-test1","44263", "descripcion gral", "categoria", "imagen3")
// getProducts()
// getProductById('689572871d6a1c6cf2ff2e56')
// updateProductById('689572871d6a1c6cf2ff2e56', {nombre: "nuevo-producto", precio: "34544"})
// deleteProductById('689575761585baea828b0476')