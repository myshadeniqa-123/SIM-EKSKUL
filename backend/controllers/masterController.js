const db = require("../config/db");

exports.getAllSiswa = async (req, res) => {
  try {
    const [results] = await db.query(
      "SELECT nisn, nama_lengkap, kelas FROM siswa",
    );
    res.json(results);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllPembina = async (req, res) => {
  try {
    const [results] = await db.query(
      "SELECT id_pembina, nip, nama_pembina FROM pembina",
    );
    res.json(results);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllTahunAjaran = async (req, res) => {
  try {
    const [results] = await db.query("SELECT * FROM tahun_ajaran");
    res.json(results);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
