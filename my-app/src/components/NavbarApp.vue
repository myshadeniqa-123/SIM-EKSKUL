<script setup>
defineProps({
  modelValue: {
    type: String,
    default: 'ekskul',
  },
})

defineEmits(['update:modelValue'])
</script>

<template>
  <nav class="navbar">
    <h2>SIM EKSKUL</h2>

    <div class="menu">
      <button
        @click="$emit('update:modelValue', 'ekskul')"
        :class="{ active: modelValue === 'ekskul' }"
      >
        Data Ekskul
      </button>

      <button
        @click="$emit('update:modelValue', 'anggota')"
        :class="{ active: modelValue === 'anggota' }"
      >
        Data Anggota
      </button>

      <button
        @click="$emit('update:modelValue', 'prestasi')"
        :class="{ active: modelValue === 'prestasi' }"
      >
        Data Prestasi
      </button>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px 30px;
  background: #172554;
  color: white;
  flex-wrap: wrap;
  gap: 15px;
}

.navbar h2 {
  margin: 0;
}

.menu {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.menu button {
  padding: 10px 16px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  background: #334155;
  color: white;
}

.menu button.active {
  background: #2563eb;
}
</style>
