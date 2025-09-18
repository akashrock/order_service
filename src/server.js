import express from "express";
import orderRoutes from "./routes/orders.js";
import { startConsumer } from "./kafka/consumer.js";

const app = express();
app.use(express.json());

// Routes
app.use("/api/orders", orderRoutes);

// Start Kafka Consumer on server start
startConsumer();

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Order Service running on port ${PORT}`);
});