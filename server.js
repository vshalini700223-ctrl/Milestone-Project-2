//1. initialise the express
const express = require("express");
const mongoose = require("mongoose");

const app = express();
const PORT = 5001;

//2. all our app is going to use json
app.use(express.json());

mongoose.connect("mongodb+srv://vshalini700223_db_user:duSuOcHCVhaq3NPW@cluster0.boki835.mongodb.net/ecommerce")
.then(() => {
    console.log("MongoDB connected successfully!");

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
})
.catch(err => console.log(err));
// Enable cors at the server side. 
const cors = require('cors')
const corsOption = {
    origin: ['http://localhost:3000'],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
}
app.use(cors(corsOption));

//4. Create database schema
const customerSchema = new mongoose.Schema({
    customerId: Number,
    name: String,
    email: String,
    city: String
});
const Customer = mongoose.model("Customer", customerSchema, "customers");
const orderSchema = new mongoose.Schema({
    orderId: Number,
    products: [
        {
            productId: Number,
            productName: String,
            price: Number,
            quantity: Number
        }
    ],
    totalAmount: Number,
    status: {
        type: String,
        default: "Pending"
    }
});

const Order = mongoose.model("Order", orderSchema, "orders");
// Add Order
app.post("/orders", async (req, res) => {
    try {
        const order = new Order({
            orderId: Date.now(),
            products: req.body.products,
            totalAmount: req.body.totalAmount
        });

        const result = await order.save();

        res.status(201).json({
            message: "Order saved successfully",
            order: result
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: error.message });
    }
});
const productSchema = new mongoose.Schema({
    productId: Number,
    name: String,
    price: Number,
    category: String
});
const Product = mongoose.model("Product", productSchema, "products");
// 10. Health Check
app.get("/", (req, res) => {
    res.send("E-Commerce Management System is running successfully.");
});

// 11. Add Customer
app.post("/customers", async (req, res) => {
    try {
        const customer = new Customer(req.body);
        const result = await customer.save();
        console.log(result);
        res.send("Customer saved successfully");
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 12. Fetch All Customers
app.get("/customers", async (req, res) => {
    try {
        const output = await Customer.find();
        res.send(output);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 13. Fetch Customer by ID
app.get("/customers/:id", async (req, res) => {
    try {
        const idd = parseInt(req.params.id);
        const customer = await Customer.findOne({ customerId: idd });

        if (!customer) {
            return res.status(404).json({ error: "Customer not found" });
        }

        res.send(customer);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 14. Delete Customer
app.delete("/customers/:id", async (req, res) => {
    try {
        const idd = parseInt(req.params.id);
        const result = await Customer.findOneAndDelete({ customerId: idd });

        if (!result) {
            return res.status(404).json({ error: "Customer not found" });
        }

        res.json({ message: "Customer deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 15. Add Product
app.post("/products", async (req, res) => {
    try {
        const product = new Product(req.body);
        const result = await product.save();
        console.log(result);
        res.send("Product saved successfully");
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 16. Fetch All Products
app.get("/products", async (req, res) => {
    try {
        const output = await Product.find();
        res.send(output);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 17. Fetch Product by ID
app.get("/products/:id", async (req, res) => {
    try {
        const idd = parseInt(req.params.id);
        const product = await Product.findOne({ productId: idd });

        if (!product) {
            return res.status(404).json({ error: "Product not found" });
        }

        res.send(product);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 18. Delete Product
app.delete("/products/:id", async (req, res) => {
    try {
        const idd = parseInt(req.params.id);
        const result = await Product.findOneAndDelete({ productId: idd });

        if (!result) {
            return res.status(404).json({ error: "Product not found" });
        }

        res.json({ message: "Product deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 19. Add Order
app.post("/orders", async (req, res) => {
    try {
        const order = new Order(req.body);
        const result = await order.save();
        console.log(result);
        res.send("Order saved successfully");
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 20. Fetch All Orders
app.get("/orders", async (req, res) => {
    try {
        const output = await Order.find();
        res.send(output);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 21. Fetch Order by ID
app.get("/orders/:id", async (req, res) => {
    try {
        const idd = parseInt(req.params.id);
        const order = await Order.findOne({ orderId: idd });

        if (!order) {
            return res.status(404).json({ error: "Order not found" });
        }

        res.send(order);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 22. Delete Order
app.delete("/orders/:id", async (req, res) => {
    try {
        const idd = parseInt(req.params.id);
        const result = await Order.findOneAndDelete({ orderId: idd });

        if (!result) {
            return res.status(404).json({ error: "Order not found" });
        }

        res.json({ message: "Order deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
