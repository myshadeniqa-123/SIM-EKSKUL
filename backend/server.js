const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./config/db");
const ekskulRoutes = require("./routes/ekskulRoutes");
const anggotaRoutes = require("./routes/anggotaRoutes");
const prestasiRoutes = require("./routes/prestasiRoutes");
const masterRoutes = require("./routes/masterRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/ekskul", ekskulRoutes);
app.use("/api/anggota", anggotaRoutes);
app.use("/api/prestasi", prestasiRoutes);
app.use("/api/master", masterRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server berjalan di port ${PORT}`);
  console.log("MASTER ROUTES:", typeof masterRoutes);
});
