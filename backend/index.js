require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const authRoute = require("./Routes/TestAuthRoute"); // Temporary change

const { HoldingsModel } = require("./model/HoldingsModel");
const { PositionsModel } = require("./model/PositionsModel");
const { OrdersModel } = require("./model/OrdersModel");

const PORT = process.env.PORT || 3002;
const uri = process.env.MONGO_URL;

const app = express();

// ✅ FIXED: Allow requests from both frontend and dashboard apps
app.use(cors({
  origin: ["http://localhost:3000", "http://localhost:3001"], // Both ports
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true,
}));

// Alternative: For development only - allow all origins
// app.use(cors());

app.use(cookieParser());
app.use(express.json());
app.use(bodyParser.json());

// ✅ Debug middleware to log all requests
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  console.log('Request body:', req.body);
  console.log('Request headers:', req.headers);
  next();
});

// ✅ Test route to verify server is working
app.get('/test', (req, res) => {
  res.json({ message: 'Backend is working!' });
});

// ✅ Use your AuthRoute (this contains the /signup route)
app.use("/", authRoute);

console.log("✅ AuthRoute loaded");

// ✅ List all registered routes for debugging
app._router.stack.forEach((middleware) => {
  if (middleware.route) {
    console.log(`Route: ${Object.keys(middleware.route.methods)} ${middleware.route.path}`);
  } else if (middleware.name === 'router') {
    middleware.handle.stack.forEach((handler) => {
      if (handler.route) {
        console.log(`Router Route: ${Object.keys(handler.route.methods)} ${handler.route.path}`);
      }
    });
  }
});

// Your existing routes
app.get("/allHoldings", async (req, res) => {
  let allHoldings = await HoldingsModel.find({});
  res.json(allHoldings);
});

app.get("/allPositions", async (req, res) => {
  let allPositions = await PositionsModel.find({});
  res.json(allPositions);
});

app.post("/newOrder", async (req, res) => {
  let newOrder = new OrdersModel({
    name: req.body.name,
    qty: req.body.qty,
    price: req.body.price,
    mode: req.body.mode,
  });


  newOrder.save();
  res.send("Order saved!");
});

// ✅ Add error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// ✅ Add 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// ✅ Better MongoDB connection with options
const connectDB = async () => {
  try {
    const mongooseOptions = {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000, // Timeout after 5s instead of 30s
      socketTimeoutMS: 45000, // Close sockets after 45s of inactivity
    };

    await mongoose.connect(uri, mongooseOptions);
    console.log("✅ Database connected successfully!");
  } catch (error) {
    console.error("❌ Database connection error:", error.message);
    console.error("💡 Check if your IP is whitelisted in MongoDB Atlas");
    console.error("💡 Verify your connection string in .env file");
    process.exit(1);
  }
};

app.listen(PORT, () => {
  console.log(`🚀 Backend server running on port ${PORT}`);
  connectDB();
});