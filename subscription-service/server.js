require("dotenv").config();
const app = require("./app");
const { startConsumer } = require("./messaging/consumer");

const PORT = process.env.PORT || 3001;

startConsumer()
  .then(() => {
    app.listen(PORT, () => console.log(`Subscription service di port ${PORT}`));
  })
  .catch((error) => {
    console.error("Gagal terhubung ke RabbitMQ:", error.message);
    process.exit(1);
  });
