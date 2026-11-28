<script setup>
import { ref, onMounted } from 'vue'
import api from '../services/api'

const anggota = ref([])
const siswa = ref([])
const ekskul = ref([])
const tahunAjaran = ref([])
const editId = ref(null)
const error = ref('')
const loading = ref(false)

const form = ref({
  nisn: '',
  id_eskul: '',
  id_tahun_ajaran: '',
  jabatan: 'Anggota',
})

async function loadData() {
  try {
    const [resAnggota, resSiswa, resEskul, resTahun] = await Promise.all([
      api.get('/anggota'),
      api.get('/master/siswa'),
      api.get('/ekskul'),
      api.get('/master/tahun-ajaran'),
    ])

    anggota.value = resAnggota.data
    siswa.value = resSiswa.data
    ekskul.value = resEskul.data
    tahunAjaran.value = resTahun.data
  } catch (err) {
    error.value = 'Gagal mengambil data anggota.'
  }
}

async function simpanData() {
  if (!form.value.nisn || !form.value.id_eskul || !form.value.id_tahun_ajaran) {
    alert('Lengkapi semua data terlebih dahulu!')
    return
  }

  loading.value = true

  try {
    if (editId.value) {
      await api.put(`/anggota/${editId.value}`, form.value)
    } else {
      await api.post('/anggota', form.value)
    }

    resetForm()
    await loadData()
  } catch (err) {
    error.value = err.response?.data?.message || 'Gagal menyimpan data.'
  } finally {
    loading.value = false
  }
}

function editData(item) {
  editId.value = item.id_anggota
  form.value = {
    nisn: item.nisn,
    id_eskul: item.id_eskul,
    id_tahun_ajaran: item.id_tahun_ajaran,
    jabatan: item.jabatan,
  }
}

async function hapusData(id) {
  if (!confirm('Yakin ingin menghapus anggota ini?')) return

  try {
    await api.delete(`/anggota/${id}`)
    await loadData()
  } catch (err) {
    error.value = err.response?.data?.message || 'Gagal menghapus data.'
  }
}

function resetForm() {
  editId.value = null
  form.value = {
    nisn: '',
    id_eskul: '',
    id_tahun_ajaran: '',
    jabatan: 'Anggota',
  }
}

onMounted(loadData)
</script>

<template>
  <main class="container">
    <h1>Data Anggota Ekskul</h1>

    <p v-if="error" class="error">{{ error }}</p>

    <form class="form" @submit.prevent="simpanData">
      <h3>{{ editId ? 'Edit Anggota' : 'Tambah Anggota' }}</h3>

      <select v-model="form.nisn" required>
        <option value="">Pilih Siswa</option>
        <option v-for="item in siswa" :key="item.nisn" :value="item.nisn">
          {{ item.nama_lengkap }}
        </option>
      </select>

      <select v-model="form.id_eskul" required>
        <option value="">Pilih Ekskul</option>
        <option v-for="item in ekskul" :key="item.id_eskul" :value="item.id_eskul">
          {{ item.nama_eskul }}
        </option>
      </select>

      <select v-model="form.id_tahun_ajaran" required>
        <option value="">Pilih Tahun Ajaran</option>
        <option
          v-for="item in tahunAjaran"
          :key="item.id_tahun_ajaran"
          :value="item.id_tahun_ajaran"
        >
          {{ item.nama_tahun }} - {{ item.semester }}
        </option>
      </select>

      <select v-model="form.jabatan">
        <option value="Anggota">Anggota</option>
        <option value="Ketua">Ketua</option>
        <option value="Wakil Ketua">Wakil Ketua</option>
      </select>

      <button type="submit" :disabled="loading">
        {{ loading ? 'Menyimpan...' : editId ? 'Update' : 'Simpan' }}
      </button>

      <button v-if="editId" type="button" class="cancel" @click="resetForm">Batal</button>
    </form>

    <section class="data">
      <h3>Daftar Anggota</h3>

      <table>
        <thead>
          <tr>
            <th>No</th>
            <th>Nama Siswa</th>
            <th>Ekskul</th>
            <th>Tahun Ajaran</th>
            <th>Jabatan</th>
            <th>Aksi</th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="(item, index) in anggota" :key="item.id_anggota">
            <td>{{ index + 1 }}</td>
            <td>{{ item.nama_lengkap }}</td>
            <td>{{ item.nama_eskul }}</td>
            <td>{{ item.nama_tahun }} - {{ item.semester }}</td>
            <td>{{ item.jabatan }}</td>
            <td>
              <button @click="editData(item)">Edit</button>
              <button class="delete" @click="hapusData(item.id_anggota)">Hapus</button>
            </td>
          </tr>

          <tr v-if="anggota.length === 0">
            <td colspan="6">Belum ada data anggota.</td>
          </tr>
        </tbody>
      </table>
    </section>
  </main>
</template>

<style scoped>
.container {
  padding: 24px;
}

.form,
.data {
  background: white;
  padding: 20px;
  margin-bottom: 24px;
  border-radius: 10px;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

input,
select {
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 6px;
}

button {
  padding: 9px 14px;
  border: none;
  border-radius: 6px;
  background: #2563eb;
  color: white;
  cursor: pointer;
  margin-right: 5px;
}

button:disabled {
  opacity: 0.6;
}

.delete {
  background: #dc2626;
}

.cancel {
  background: #64748b;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th,
td {
  padding: 10px;
  border: 1px solid #ddd;
  text-align: left;
}

.error {
  color: red;
}
</style>
