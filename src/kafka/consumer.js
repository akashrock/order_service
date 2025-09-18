import { Kafka } from "kafkajs";
import { processOrder } from "./processor.js";

const kafka = new Kafka({
  clientId: "order-service",
  brokers: ["kafka:9092"],
});

const consumer = kafka.consumer({ groupId: "order-consumer-group" });

export async function startConsumer() {
  await consumer.connect();
  await consumer.subscribe({ topic: "orders", fromBeginning: true });

  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      const order = JSON.parse(message.value.toString());
      console.log("📩 Consumed order:", order);
      await processOrder(order);
    },
  });
}