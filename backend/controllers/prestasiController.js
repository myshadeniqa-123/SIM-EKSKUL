const db = require("../config/db");

exports.getAllPrestasi = async (req, res) => {
  try {
    const [results] = await db.query(`
      SELECT 
        prestasi.*,
        eskul.nama_eskul,
        siswa.nama_lengkap
      FROM prestasi
      INNER JOIN eskul ON prestasi.id_eskul = eskul.id_eskul
      INNER JOIN siswa ON prestasi.nisn = siswa.nisn
    `);

    res.json(results);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createPrestasi = async (req, res) => {
  try {
    const { id_eskul, nisn, peringkat } = req.body;

    const [result] = await db.query(
      "INSERT INTO prestasi (id_eskul, nisn, peringkat) VALUES (?, ?, ?)",
      [id_eskul, nisn, peringkat],
    );

    res.status(201).json({
      message: "Data prestasi berhasil ditambahkan",
      id: result.insertId,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deletePrestasi = async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await db.query(
      "DELETE FROM prestasi WHERE id_prestasi = ?",
      [id],
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Data prestasi tidak ditemukan" });
    }

    res.json({ message: "Data prestasi berhasil dihapus" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
