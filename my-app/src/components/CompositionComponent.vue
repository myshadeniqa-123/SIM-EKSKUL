<script setup>
import { ref } from 'vue'

const name = 'mysha deniqa fyola'
const result = ref('')

const showName = () => {
  result.value = 'Nama saya: ' + name
  console.log(result.value)
}
</script>

<template>
  <div>
    <h2>Composition API</h2>
    <button @click="showName">Show Name (Composition)</button>

    <p>{{ result }}</p>
  </div>
</template>
