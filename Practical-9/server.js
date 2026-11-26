
const express = require("express");

const app = express();

app.use(express.json());

// Temporary product data
let products = [
    {
        id: 1,
        name: "Laptop",
        price: 50000,
        description: "Dell Laptop"
    },
    {
        id: 2,
        name: "Mobile",
        price: 20000,
        description: "Samsung Mobile"
    }
];

// 1. READ all products
app.get("/products", (req, res) => {

    res.json(products);

});

// 2. READ single product
app.get("/products/:id", (req, res) => {

    const product = products.find(
        p => p.id === Number(req.params.id)
    );

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    res.json(product);

});

// 3. CREATE product
app.post("/products", (req, res) => {

    const { name, price, description } = req.body;

    if (!name || price === undefined || !description ||
        !Number.isFinite(Number(price)) ||
        Number(price) < 0) {
        return res.status(400).json({
            message: "Valid product details required"
        });
    }

    const newProduct = {
        id: products.length
            ? Math.max(...products.map(p => p.id)) + 1
            : 1,
        name,
        price: Number(price),
        description
    };

    products.push(newProduct);

    res.status(201).json(newProduct);

});

// 4. UPDATE product
app.put("/products/:id", (req, res) => {

    const product = products.find(
        p => p.id === Number(req.params.id)
    );

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    const { name, price, description } = req.body;

    if (!name || price === undefined || !description ||
        !Number.isFinite(Number(price)) ||
        Number(price) < 0) {
        return res.status(400).json({
            message: "Valid product details required"
        });
    }

    product.name = name;
    product.price = Number(price);
    product.description = description;

    res.json({
        message: "Product updated successfully",
        product
    });

});

// 5. DELETE product
app.delete("/products/:id", (req, res) => {

    const id = Number(req.params.id);

    const index = products.findIndex(
        p => p.id === id
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    products.splice(index, 1);

    res.json({
        message: "Product deleted successfully"
    });

});

// Start server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
