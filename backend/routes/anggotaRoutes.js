const express = require("express");
const router = express.Router();
const controller = require("../controllers/anggotaController");

router.get("/", controller.getAllAnggota);
router.post("/", controller.createAnggota);
router.put("/:id", controller.updateAnggota);
router.delete("/:id", controller.deleteAnggota);

module.exports = router;
