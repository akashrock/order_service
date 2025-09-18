import { sendMessage } from "../kafka/producer.js";

export async function createOrder(orderData) {
  const order = {
    id: Date.now(),
    customer: orderData.customer,
    amount: orderData.amount,
    status: "NEW",
  };

  await sendMessage("orders", order);

  return order;
}