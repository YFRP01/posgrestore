import { sql } from "../config/db.js";

export const getProducts = async (req, res) =>{
    try {
        const products = await sql`
            SELECT * FROM products 
            ORDER BY created_at DESC`;
        console.log("fetched products", products);
        
        res.status(200).json({success:true, data: products});

    } catch (error) {
        console.log("Error getProducts", error);
        res.status(500).json({success:false, message: "Error fetching products"});   
    }
};

export const createProduct = async (req, res) => {
    const { name, price, image } = req.body;
    if(!name || !price || !image){
        return res.status(400).json
    }
    try {
        const newProduct = await sql`
            INSERT INTO products(name,price,image) 
            VALUES(${name}, ${price}, ${image}) RETURNING *`;
        res.status(201).json({success:true, data: newProduct[0]});
        console.log("new produc added", newProduct);
        
    } catch (error) {
        console.log("Error in create Products", error);
        res.status(500).json({success:false, message: "Error creating products"});   
    }
}

export const getProduct = async (req, res) => {
    const { id } = req.params;
    try {
        const product = await sql`SELECT * FROM products WHERE id = ${id}`;
        if(product.length === 0){
            return res.status(404).json({success:false, message:"Product not found"})
        }
        res.status(200).json({success:true, data: product[0]});
    } catch (error) {
        console.log("Error in fetching Product", error);
        res.status(500).json({success:false, message: "Error fetching product"});   
    }
}

export const updateProduct = async (req, res) => {
    const { id } = req.params;
    const { name, price, image } = req.body;
    try {
        
        const updatedProduct = await sql`
            UPDATE products SET name = COALESCE(${name}, name), price = COALESCE(${price}, price), image = COALESCE(${image}, image) WHERE id = ${id} RETURNING *`;
        if(updatedProduct.length === 0){
            return res.status(404).json({success:false, message:"Product not found"})
        }
        res.status(200).json({success:true, data: updatedProduct[0]});
    } catch (error) {
        console.log("Error in updating Product", error);
        res.status(500).json({success:false, message: "Error updating product"});   
    }
}

export const deleteProduct = async (req, res) => {
    const { id } = req.params;
    try {
        const deletedProduct = await sql`DELETE FROM products WHERE id = ${id}`;
        if(deletedProduct.count === 0){
            return res.status(404).json({success:false, message:"Product not found"})
        }
        res.status(200).json({success:true, message: "Product deleted successfully"});
    } catch (error) {
        console.log("Error in deleting Product", error);
        res.status(500).json({success:false, message: "Error deleting product"});   
    }
} 
