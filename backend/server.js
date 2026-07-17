import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import cors from "cors";
import dotenv from "dotenv";

import productRoutes from "./routes/productRoutes.js";
import { sql } from "./config/db.js";
import { aj } from "./lib/arcjet.js";

dotenv.config(); // Load environment variables from .env file

const app = express();
const PORT = process.env.PORT || 3000; // Use PORT from environment variables or default to 3000

app.use(express.json()); //middleware for parsing JSON
app.use(cors()); //middleware for handling CORS
app.use(helmet()); //middleware for security
app.use(morgan("dev")); //middleware for request logging

// apply arcjet rate limit to all routes
app.use(async (req, res, next) => {
    try {
        const decision = await aj.protect(req, { requested: 1 }); // specifies each request consumes 1 token from the bucket
        if(decision.isDenied()){
            if(decision.reason.isRateLimit()){
                res.status(429).json({success:false, message: "Too Many Requests"});
            }
            else if(decision.reason.isBot()){
                res.status(403).json({success:false, message: "No bots allowed"});
            }
            else {
                res.status(403).json({success:false, message: "Forbidden"});
            }
            return;
        }

        //checked for spoofed bots
        if(decision.results.some((result) => result.reason.isBot() && result.reason.isSpoofedBot())){
            res.status(403).json({success:false, message: "No bots allowed"});
            return;
        }

        next();
    } catch (error) {
        console.log("Error in Arcjet middleware", error);
        res.status(500).json({success:false, message: "Internal Server Error"});
        next(error);
    }
})


app.use("/api/products", productRoutes)

async function initDB() {
    try {
        await sql`CREATE TABLE IF NOT EXISTS products (
            id SERIAL PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            price DECIMAL(10, 2) NOT NULL,
            image VARCHAR(255),
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )`;
        console.log("Database initialized successfully");
    } catch (error) {
        console.log("Error initialising DB", error);
        
    }
}
initDB().then(() => {
    app.listen(PORT, () =>{
        console.log(`Server runs at port ` + PORT);
    })    
})
