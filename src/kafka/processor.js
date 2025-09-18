import { sendMessage } from "./producer.js";

export async function processOrder(order) {
  const processed = {
    ...order,
    tax: order.amount * 0.18,
    total: order.amount * 1.18,
    status: "PROCESSED",
  };

  console.log("🔄 Processed Order:", processed);

  await sendMessage("processed-orders", processed);
}