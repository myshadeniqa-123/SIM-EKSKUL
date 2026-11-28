const express = require("express");
const router = express.Router();
const controller = require("../controllers/prestasiController");

router.get("/", controller.getAllPrestasi);
router.post("/", controller.createPrestasi);
router.delete("/:id", controller.deletePrestasi);

module.exports = router;
