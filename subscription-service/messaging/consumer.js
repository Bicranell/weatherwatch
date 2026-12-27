const amqp = require("amqplib");
const notificationModel = require("../models/notificationModel");

async function startConsumer() {
  const conn = await amqp.connect(process.env.RABBITMQ_URL);
  conn.on("error", (error) =>
    console.error("Koneksi RabbitMQ error:", error.message),
  );
  conn.on("close", () => process.exit(1));
  const channel = await conn.createChannel();
  const queue = "subscription.weather-updated";

  await channel.assertExchange("weather.events", "topic", { durable: true });
  await channel.assertQueue(queue, { durable: true });
  await channel.bindQueue(queue, "weather.events", "weather.updated");

  channel.consume(queue, async (msg) => {
    if (!msg) return;
    try {
      const event = JSON.parse(msg.content.toString());
      await notificationModel.createForSubscribers(
        event.location_key,
        `Cuaca ${event.name} telah diperbarui`,
      );
      console.log("Event diproses:", event.location_key);
      channel.ack(msg);
    } catch (error) {
      console.error("Gagal memproses event:", error.message);
      channel.nack(msg, false, false);
    }
  });
}

module.exports = { startConsumer };
