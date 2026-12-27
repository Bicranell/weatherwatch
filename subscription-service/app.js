const express = require("express");
const cors = require("cors");
const notificationRoutes = require("./routes/notificationRoutes");
const savedRoutes = require("./routes/savedRoutes");
const { favorites, subscriptions } = require("./models/savedModel");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (req, res) =>
  res.json({ status: "ok", service: "subscription-service" }),
);
app.use("/notifications", notificationRoutes);
app.use("/favorites", savedRoutes(favorites));
app.use("/subscriptions", savedRoutes(subscriptions));
app.use((req, res) =>
  res.status(404).json({ message: "Endpoint tidak dikenal" }),
);

app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  console.error(
    JSON.stringify({
      level: "error",
      service: "subscription-service",
      requestId: req.get("x-request-id"),
      msg: error.message,
    }),
  );
  res
    .status(500)
    .json({ message: "Terjadi kesalahan di subscription-service" });
});

module.exports = app;
