<template>
  <div class="index-page">
    <h1>Frontend Integration Demo</h1>
    <div v-if="loading">Loading...</div>
    <div v-else-if="error" class="error">{{ error }}</div>
    <div v-else class="data">
      <p>Message from Backend: {{ apiData.message }}</p>
      <p>Timestamp: {{ apiData.timestamp }}</p>
    </div>
    <button @click="fetchData">Refresh Data</button>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'

const apiData = ref({})
const loading = ref(false)
const error = ref(null)

const fetchData = async () => {
  loading.value = true
  error.value = null
  try {
    const apiUrl = import.meta.env.VITE_API_URL + '/api/demo'
    console.log('Fetching from:', apiUrl)
    const response = await axios.get(apiUrl)
    apiData.value = response.data
  } catch (err) {
    console.error('API Error:', err)
    error.value = 'Failed to fetch data: ' + (err.message || 'Unknown error')
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchData()
})
</script>

<style scoped>
.index-page {
  text-align: center;
  margin-top: 50px;
}
.error {
  color: red;
}
.data {
  margin: 20px 0;
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 8px;
}
</style>
