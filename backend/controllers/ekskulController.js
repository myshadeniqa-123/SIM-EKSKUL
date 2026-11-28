const db = require("../config/db");

exports.getAllEskul = async (req, res) => {
  try {
    const [results] = await db.query("SELECT * FROM eskul");
    res.json(results);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getEskulById = async (req, res) => {
  try {
    const { id } = req.params;
    const [results] = await db.query("SELECT * FROM eskul WHERE id_eskul = ?", [
      id,
    ]);

    if (results.length === 0) {
      return res.status(404).json({ message: "Data ekskul tidak ditemukan" });
    }

    res.json(results[0]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createEskul = async (req, res) => {
  try {
    const { nama_eskul, kategori, id_pembina } = req.body;

    const [result] = await db.query(
      "INSERT INTO eskul (nama_eskul, kategori, id_pembina) VALUES (?, ?, ?)",
      [nama_eskul, kategori, id_pembina],
    );

    res.status(201).json({
      message: "Data ekskul berhasil ditambahkan",
      id: result.insertId,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateEskul = async (req, res) => {
  try {
    const { id } = req.params;
    const { nama_eskul, kategori, id_pembina } = req.body;

    const [result] = await db.query(
      "UPDATE eskul SET nama_eskul = ?, kategori = ?, id_pembina = ? WHERE id_eskul = ?",
      [nama_eskul, kategori, id_pembina, id],
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Data ekskul tidak ditemukan" });
    }

    res.json({ message: "Data ekskul berhasil diubah" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteEskul = async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await db.query("DELETE FROM eskul WHERE id_eskul = ?", [
      id,
    ]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Data ekskul tidak ditemukan" });
    }

    res.json({ message: "Data ekskul berhasil dihapus" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
