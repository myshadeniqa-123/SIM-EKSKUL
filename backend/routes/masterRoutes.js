const express = require("express");
const router = express.Router();
const controller = require("../controllers/masterController");

router.get("/siswa", controller.getAllSiswa);
router.get("/pembina", controller.getAllPembina);
router.get("/tahun-ajaran", controller.getAllTahunAjaran);

console.log("MASTER ROUTES BERHASIL DIMUAT");

module.exports = router;
