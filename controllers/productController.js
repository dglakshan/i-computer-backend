import Product from "../models/productModel.js";
import { isAdmin } from "./userController.js";


export async function createProduct(req, res) {
    if (!isAdmin(req)) {
        return res.status(401).json({ message: "Access denied, admins only" });
    }

    try {
        const { productId, name, price } = req.body;
        if (!name) {
            return res.status(400).json({ message: "Product name is required" });
        }

        if (!productId) {
            return res.status(400).json({ message: "Product ID is required" });
        }

        if (price == null) {
            return res.status(400).json({ message: "Product price is required" });
        }
        const existingProduct = await Product.findOne({ productId });
        if (existingProduct) {
            return res.status(400).json({
                message: "Product with given productId already exists"
            });
        }

        const data = {
            name: req.body.name,
            productId: req.body.productId,
            description: req.body.description || "",
            price: req.body.price,
            altNames: req.body.altNames || [],
            labelledPrice: req.body.labelledPrice || req.body.price,
            category: req.body.category || "others",
            images: req.body.images || [],
            isVisible: req.body.isVisible ?? true,
            brand: req.body.brand || "Generic",
            model: req.body.model || "Standard"
        };

        const newProduct = new Product(data);
        await newProduct.save();

        return res.status(201).json({
            message: "Product added successfully",
            product: newProduct
        });
    } catch (err) {
        console.error("Error adding product:", err);
        return res.status(500).json({ message: "Error adding product" });
    }
}


export async function deleateProduct(req,res) {
    if(!isAdmin(req)){
        res.status(401).json({massage : "product delete admins only"})
        return;
    }

    try {
        if(req.productId != null){
            await Product.deleteOne({productId : req.params.productId})
            res.json({massage : "product id with given product delete success"})
        }
    }catch(error){
        res.status(400).json({massage : "error deleting product",error : error})
    }
}


export async function updateProduct(request,res){
    if(!isAdmin(req)){
        res.status(404).json({massage : "access denited,update products admins only"})
        return;
    }
    
    try{
        const findedProduct = await Product.findOne({
            productId : req.params.productId
        })
        if(findedProduct == null){
            res.status(400).json({massage : "Product ID with given product not found"})
            return;
        }

        const updatedProduct = {}

        if(req.body.name == null){
            res.status(400).json({massage :"Product name is required"})
            return
        }

        if(req.body.price == null){
            res.status(400).json({massage :"Product price is required"})
            return
        }
        updatedProduct.name = req.body.name
        updatedProduct.description = req.body.description
        updatedProduct.altNames = req.body.altNames || []
        updatedProduct.leballedPrice = req.body.leballedPrice || req.body.price
        updatedProduct.category = req.body.category || "others"
        updatedProduct.images = req.body.images
        updatedProduct.isisVisible = req.body.isVisible
        updatedProduct.brand = req.body.brand || "Generic"
        updatedProduct.model = req.body.model || "Standerd" 

    }catch{
        res.status(400).json({massage : "error updating product"})
    }
}


export async function getAllProducts(req,res) {
    try{
        if(isAdmin(req)){
            const products = await Product.find()
            if(products != null){
                res.status(200).json(products)
            }else{
                res.status(400).json({massage : "Products not found"})
            }
        }else{
            const products =  await Product.find({isVisible : true})
            if(products != null){
                res.status(200).json(products)
            }else{
                res.status(400).json({massage : "Products not found"})
            } 
        }
    }catch(error){
        res.status(400).json({massage : "error geting products",error : error})
    }
}


/*export async function getProductById(req,res) {
    try{
        const productId = req.params.productId
        const product = await Product.findOne({productId : productId})

        if(product == null){
            res.status(400).json({massage : "product not found"})
            return
        }

        if(!product.isVisible){
            if(isAdmin(req)){
                res.json(product)
                return
            }else{
                res.status(401).json({massage :"This product view only admins"})
                return
            }
        }
        
        res.json(product)
           
    }

    catch(error){
        res.status(400).json({massage : "error geting product",error : error})
    }
}*/

export async function getProductById(req , res){
    try{

        const productId = req.params.productId;
        const product = await Product.findOne({productId: productId});

        if(product == null){
            res.status(404).json({message : "Product not found"});
            return;
        }

        if(!product.isVisible){
            if(!isAdmin(req)){
                res.status(404).json({message : "Product not found.vhh"});
                return;
            }
        }
        res.status(200).json(product);

    }catch(error){
        res.status(500).json({message : "Error fetching product" , error : error});
    }
}













