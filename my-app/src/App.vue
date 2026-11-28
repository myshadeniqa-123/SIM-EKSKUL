<script setup>
import { ref, onMounted, computed } from 'vue'
import axios from 'axios'
import PrestasiView from './components/PrestasiView.vue'
import AnggotaView from './components/AnggotaView.vue'

const halaman = ref('ekskul')

const ekskul = ref([])
const loading = ref(false)
const pencarian = ref('')
const kategoriFilter = ref('')
const modeEdit = ref(false)
const idEdit = ref(null)

const form = ref({
  nama_eskul: '',
  kategori: '',
  id_pembina: '',
})

const ekskulFilter = computed(() => {
  return ekskul.value.filter((item) => {
    const cocokNama = item.nama_eskul.toLowerCase().includes(pencarian.value.toLowerCase())
    const cocokKategori = kategoriFilter.value === '' || item.kategori === kategoriFilter.value
    return cocokNama && cocokKategori
  })
})

const ambilEkskul = async () => {
  loading.value = true
  try {
    const response = await axios.get('http://localhost:5000/api/ekskul')
    ekskul.value = response.data
  } catch (error) {
    alert('Gagal mengambil data ekskul')
  } finally {
    loading.value = false
  }
}

const resetForm = () => {
  form.value = {
    nama_eskul: '',
    kategori: '',
    id_pembina: '',
  }
  modeEdit.value = false
  idEdit.value = null
}

const tambahEkskul = async () => {
  try {
    await axios.post('http://localhost:5000/api/ekskul', form.value)
    alert('Ekskul berhasil ditambahkan!')
    resetForm()
    ambilEkskul()
  } catch (error) {
    alert('Gagal menambahkan ekskul')
  }
}

const editEkskul = (item) => {
  modeEdit.value = true
  idEdit.value = item.id_eskul
  form.value = {
    nama_eskul: item.nama_eskul,
    kategori: item.kategori,
    id_pembina: item.id_pembina,
  }
}

const simpanEdit = async () => {
  try {
    await axios.put(`http://localhost:5000/api/ekskul/${idEdit.value}`, form.value)
    alert('Ekskul berhasil diedit!')
    resetForm()
    ambilEkskul()
  } catch (error) {
    alert('Gagal mengedit ekskul')
  }
}

const hapusEkskul = async (id) => {
  if (!confirm('Yakin ingin menghapus ekskul ini?')) return
  try {
    await axios.delete(`http://localhost:5000/api/ekskul/${id}`)
    alert('Ekskul berhasil dihapus!')
    ambilEkskul()
  } catch (error) {
    alert('Gagal menghapus ekskul')
  }
}

onMounted(ambilEkskul)
</script>

<template>
  <div class="container">
    <nav>
      <button @click="halaman = 'ekskul'">Data Ekskul</button>
      <button @click="halaman = 'anggota'">Data Anggota</button>
      <button @click="halaman = 'prestasi'">Data Prestasi</button>
    </nav>

    <div v-if="halaman === 'ekskul'">
      <h1>Sistem Informasi Ekstrakurikuler</h1>
      <p>SMKN 5 Telkom Banda Aceh</p>

      <h2>Data Ekstrakurikuler</h2>

      <div class="filter">
        <input v-model="pencarian" placeholder="Cari nama ekskul..." />
        <select v-model="kategoriFilter">
          <option value="">Semua Kategori</option>
          <option value="Wajib">Wajib</option>
          <option value="Pilihan">Pilihan</option>
        </select>
      </div>

      <h3>{{ modeEdit ? 'Edit Ekstrakurikuler' : 'Tambah Ekstrakurikuler' }}</h3>

      <form @submit.prevent="modeEdit ? simpanEdit() : tambahEkskul()">
        <input v-model="form.nama_eskul" placeholder="Nama Ekskul" required />

        <select v-model="form.kategori" required>
          <option value="">Pilih Kategori</option>
          <option value="Wajib">Wajib</option>
          <option value="Pilihan">Pilihan</option>
        </select>

        <input v-model="form.id_pembina" type="number" placeholder="ID Pembina" required />

        <button type="submit">
          {{ modeEdit ? 'Simpan Perubahan' : 'Tambah Ekskul' }}
        </button>

        <button v-if="modeEdit" type="button" @click="resetForm">Batal</button>
      </form>

      <p v-if="loading">Memuat data...</p>

      <table v-else>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nama Ekskul</th>
            <th>Kategori</th>
            <th>ID Pembina</th>
            <th>Aksi</th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="item in ekskulFilter" :key="item.id_eskul">
            <td>{{ item.id_eskul }}</td>
            <td>{{ item.nama_eskul }}</td>
            <td>{{ item.kategori }}</td>
            <td>{{ item.id_pembina }}</td>
            <td>
              <button @click="editEkskul(item)">Edit</button>
              <button @click="hapusEkskul(item.id_eskul)">Hapus</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <AnggotaView v-if="halaman === 'anggota'" />
    <PrestasiView v-if="halaman === 'prestasi'" />
  </div>
</template>

<style>
.container {
  max-width: 900px;
  margin: 40px auto;
  padding: 20px;
  font-family: Arial, sans-serif;
}

h1,
h2 {
  color: #23456b;
}

input,
select,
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

.filter {
  margin: 20px 0;
  display: flex;
  gap: 10px;
}

.filter input,
.filter select {
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 5px;
}

button {
  cursor: pointer;
  background: #23456b;
  color: white;
  border: none;
  border-radius: 5px;
}

button:hover {
  background: #18334f;
}
</style>
