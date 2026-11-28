const express = require("express");
const router = express.Router();
const controller = require("../controllers/ekskulController");

router.get("/", controller.getAllEskul);
router.get("/:id", controller.getEskulById);
router.post("/", controller.createEskul);
router.put("/:id", controller.updateEskul);
router.delete("/:id", controller.deleteEskul);

module.exports = router;
