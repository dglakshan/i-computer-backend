import express from "express"
import { createProduct, deleateProduct, getAllProducts, getProductById, updateProduct } from "../controllers/productController.js"

const productRouter = express.Router()

productRouter.post("/addproduct",createProduct)
productRouter.get("/viewproducts",getAllProducts)
productRouter.get("/:productID",getProductById)
productRouter.delete("/:productID",deleateProduct)
productRouter.put("/:productID",updateProduct)



export default productRouter