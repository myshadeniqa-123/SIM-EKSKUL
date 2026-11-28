const db = require("../config/db");

exports.getAllAnggota = async (req, res) => {
  try {
    const [results] = await db.query(`
      SELECT
        anggota_eskul.*,
        siswa.nama_lengkap,
        eskul.nama_eskul,
        tahun_ajaran.nama_tahun,
        tahun_ajaran.semester
      FROM anggota_eskul
      INNER JOIN siswa
        ON anggota_eskul.nisn = siswa.nisn
      INNER JOIN eskul
        ON anggota_eskul.id_eskul = eskul.id_eskul
      INNER JOIN tahun_ajaran
        ON anggota_eskul.id_tahun_ajaran = tahun_ajaran.id_tahun_ajaran
    `);

    res.json(results);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createAnggota = async (req, res) => {
  try {
    const { nisn, id_eskul, id_tahun_ajaran, jabatan } = req.body;

    const [result] = await db.query(
      `INSERT INTO anggota_eskul
      (nisn, id_eskul, id_tahun_ajaran, jabatan)
      VALUES (?, ?, ?, ?)`,
      [nisn, id_eskul, id_tahun_ajaran, jabatan],
    );

    res.status(201).json({
      message: "Data anggota berhasil ditambahkan",
      id: result.insertId,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateAnggota = async (req, res) => {
  try {
    const { id } = req.params;
    const { nisn, id_eskul, id_tahun_ajaran, jabatan } = req.body;

    const [result] = await db.query(
      `UPDATE anggota_eskul
       SET nisn = ?, id_eskul = ?, id_tahun_ajaran = ?, jabatan = ?
       WHERE id_anggota = ?`,
      [nisn, id_eskul, id_tahun_ajaran, jabatan, id],
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Data anggota tidak ditemukan",
      });
    }

    res.json({ message: "Data anggota berhasil diubah" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteAnggota = async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await db.query(
      "DELETE FROM anggota_eskul WHERE id_anggota = ?",
      [id],
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Data anggota tidak ditemukan",
      });
    }

    res.json({ message: "Data anggota berhasil dihapus" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
