<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'

const prestasi = ref([])
const loading = ref(false)

const form = ref({
  id_eskul: '',
  nisn: '',
  peringkat: '',
})

// Mengambil data prestasi
const ambilPrestasi = async () => {
  loading.value = true

  try {
    const response = await axios.get('http://localhost:5000/api/prestasi')
    prestasi.value = response.data
  } catch (error) {
    alert('Gagal mengambil data prestasi')
  } finally {
    loading.value = false
  }
}

// Menambahkan prestasi
const tambahPrestasi = async () => {
  try {
    await axios.post('http://localhost:5000/api/prestasi', form.value)

    alert('Data prestasi berhasil ditambahkan!')

    form.value = {
      id_eskul: '',
      nisn: '',
      peringkat: '',
    }

    ambilPrestasi()
  } catch (error) {
    alert('Gagal menambahkan data prestasi')
  }
}

// Menghapus prestasi
const hapusPrestasi = async (id) => {
  if (!confirm('Yakin ingin menghapus prestasi ini?')) return

  try {
    await axios.delete(`http://localhost:5000/api/prestasi/${id}`)
    alert('Data prestasi berhasil dihapus!')
    ambilPrestasi()
  } catch (error) {
    alert('Gagal menghapus data prestasi')
  }
}

onMounted(ambilPrestasi)
</script>

<template>
  <div class="container">
    <h2>Data Prestasi</h2>

    <h3>Tambah Prestasi</h3>

    <form @submit.prevent="tambahPrestasi">
      <input v-model="form.id_eskul" type="number" placeholder="ID Ekskul" required />

      <input v-model="form.nisn" placeholder="NISN Siswa" required />

      <input v-model="form.peringkat" placeholder="Peringkat" required />

      <button type="submit">Tambah Prestasi</button>
    </form>

    <p v-if="loading">Memuat data...</p>

    <table v-else>
      <thead>
        <tr>
          <th>ID</th>
          <th>Nama Ekskul</th>
          <th>Nama Siswa</th>
          <th>Peringkat</th>
          <th>Aksi</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="item in prestasi" :key="item.id_prestasi">
          <td>{{ item.id_prestasi }}</td>
          <td>{{ item.nama_eskul }}</td>
          <td>{{ item.nama_lengkap }}</td>
          <td>{{ item.peringkat }}</td>
          <td>
            <button @click="hapusPrestasi(item.id_prestasi)">Hapus</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.container {
  padding: 20px;
  font-family: Arial, sans-serif;
}

input,
button {
  padding: 10px;
  margin: 5px;
}

table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 20px;
}

th,
td {
  border: 1px solid #ccc;
  padding: 12px;
  text-align: left;
}

th {
  background: #23456b;
  color: white;
}

button {
  background: #23456b;
  color: white;
  border: none;
  cursor: pointer;
}
</style>
