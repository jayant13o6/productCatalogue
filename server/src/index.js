import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import http from "http";
import mongoose from "mongoose";
import productRoutes from "./routes/products.js"

// import connectDB from "./config/db.js";


dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const server = http.createServer(app);
app.use(cors());
app.use(express.json());
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));


// products api : 
app.use("/product",productRoutes)

app.get("/", (req, res) => {
  res.send("Server is up and running!");
});


const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};
let startConnection = connectDB();
