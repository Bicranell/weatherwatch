const express = require("express");
const savedController = require("../controllers/savedController");

function savedRoutes(model) {
  const router = express.Router();
  const controller = savedController(model);
  router.get("/:userId", controller.index);
  router.post("/:userId", controller.store);
  router.delete("/:userId/:id", controller.destroy);
  return router;
}

module.exports = savedRoutes;
