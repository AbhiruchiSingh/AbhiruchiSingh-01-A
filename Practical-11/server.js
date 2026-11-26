
const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/productDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Create Product Schema
const productSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    price: {
        type: Number,
        required: true,
        min: 0
    },

    description: {
        type: String,
        required: true
    }

});

// Create Model
const Product = mongoose.model(
    "Product",
    productSchema
);

// 1. CREATE
app.post("/products", async (req, res) => {

    try {

        const product = await Product.create(req.body);

        res.status(201).json(product);

    }

    catch (error) {

        res.status(400).json({
            message: error.message
        });

    }

});

// 2. READ ALL
app.get("/products", async (req, res) => {

    try {

        const products = await Product.find();

        res.json(products);

    }

    catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});

// 3. READ SINGLE
app.get("/products/:id", async (req, res) => {

    try {

        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.json(product);

    }

    catch (error) {

        res.status(400).json({
            message: error.message
        });

    }

});

// 4. UPDATE
app.put("/products/:id", async (req, res) => {

    try {

        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.json({
            message: "Product updated",
            product
        });

    }

    catch (error) {

        res.status(400).json({
            message: error.message
        });

    }

});

// 5. DELETE
app.delete("/products/:id", async (req, res) => {

    try {

        const product = await Product.findByIdAndDelete(
            req.params.id
        );

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.json({
            message: "Product deleted successfully"
        });

    }

    catch (error) {

        res.status(400).json({
            message: error.message
        });

    }

});

// Start server after MongoDB connects
mongoose.connection.once("open", () => {

    app.listen(3000, () => {
        console.log("Server running on port 3000");
    });

});
