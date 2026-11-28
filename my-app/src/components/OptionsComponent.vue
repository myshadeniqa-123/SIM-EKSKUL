<script>
export default {
  data() {
    return {
      name: 'mysha deniqa fyola',
      result: '',
    }
  },
  methods: {
    showName() {
      this.result = 'Nama saya: ' + this.name
      console.log(this.result)
    },
  },
}
</script>

<template>
  <div>
    <h2>Options API</h2>
    <button @click="showName">Show Name (Options)</button>
    <p>{{ result }}</p>
  </div>
</template>
