<template>
  <div>
    <router-link to="/booking-services" class="btn btn-outline-dark mb-3">
      ← Back
    </router-link>

    <h3>Booking Service Details</h3>

    <div v-if="loading">Loading...</div>

    <template v-else>
      <table v-if="bookingService" class="table table-bordered">
        <tr>
          <th>ID</th>
          <td>{{ bookingService.id }}</td>
        </tr>
        <tr>
          <th>Booking ID</th>
          <td>{{ bookingService.booking_id }}</td>
        </tr>
        <tr>
          <th>Service ID</th>
          <td>{{ bookingService.service_id }}</td>
        </tr>
        <tr>
          <th>Price</th>
          <td>{{ bookingService.price }}</td>
        </tr>
        <tr>
          <th>Quantity</th>
          <td>{{ bookingService.quantity }}</td>
        </tr>
        <tr>
          <th>Created At</th>
          <td>{{ bookingService.created_at }}</td>
        </tr>
        <tr>
          <th>Updated At</th>
          <td>{{ bookingService.updated_at }}</td>
        </tr>
      </table>

      <div v-else class="alert alert-warning">
        Booking Service not found
      </div>
    </template>

    <router-link
      v-if="bookingService"
      :to="`/booking-services/update/${bookingService.id}`"
      class="btn btn-success mt-3"
    >
      Edit Booking Service
    </router-link>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import api from '@/config/api'

// BookingService interface
interface BookingService {
  id: number
  booking_id: number
  service_id: number
  price: number
  quantity: number
  created_at: string
  updated_at: string
}

const route = useRoute()
const id = route.params.id as string

const bookingService = ref<BookingService | null>(null)
const loading = ref<boolean>(false)

// 🔹 Fetch single booking service
onMounted(() => {
  loading.value = true

  api.get(`/booking-services/${id}`)
    .then(res => {
      bookingService.value = res.data // assuming API returns single object
    })
    .catch(err => {
      console.error('Error fetching booking service:', err)
    })
    .finally(() => {
      loading.value = false
    })
})
</script>

<style scoped>
</style>
