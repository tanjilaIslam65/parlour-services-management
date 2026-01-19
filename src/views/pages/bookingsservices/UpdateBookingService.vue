<template>
  <div>
    <router-link to="/booking-services" class="btn btn-outline-dark">← Back</router-link>
    <h3>Update Booking Service</h3>

    <form @submit.prevent="handleSubmit">
      <div class="mb-3">
        <label for="booking">Booking</label>
        <select id="booking" class="form-control" v-model="bookingService.booking_id" required>
          <option value="" disabled>Select Booking</option>
          <option v-for="b in bookings" :key="b.id" :value="b.id">
            {{ b.id }} - {{ b.booking_date }}
          </option>
        </select>
      </div>

      <div class="mb-3">
        <label for="service">Service</label>
        <select id="service" class="form-control" v-model="bookingService.service_id" required>
          <option value="" disabled>Select Service</option>
          <option v-for="s in services" :key="s.id" :value="s.id">
            {{ s.name }}
          </option>
        </select>
      </div>

      <div class="mb-3">
        <label for="price">Price</label>
        <input type="number" step="0.01" id="price" class="form-control" v-model="bookingService.price" required />
      </div>

      <div class="mb-3">
        <label for="quantity">Quantity</label>
        <input type="number" id="quantity" class="form-control" v-model="bookingService.quantity" min="1" required />
      </div>

      <div class="mb-3">
        <button class="btn btn-success">Update</button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '@/config/api'

// Interfaces
interface BookingService {
  booking_id: number | null
  service_id: number | null
  price: number | null
  quantity: number
}

interface Booking {
  id: number
  booking_date: string
}

interface Service {
  id: number
  name: string
}

const route = useRoute()
const router = useRouter()
const id = route.params.id as string

const bookingService = ref<BookingService>({
  booking_id: null,
  service_id: null,
  price: null,
  quantity: 1
})

const bookings = ref<Booking[]>([])
const services = ref<Service[]>([])

// 🔹 Fetch BookingService data
onMounted(() => {
  api.get(`/booking-services/${id}`)
    .then(res => {
      const data = res.data
      bookingService.value.booking_id = data.booking_id
      bookingService.value.service_id = data.service_id
      bookingService.value.price = data.price
      bookingService.value.quantity = data.quantity
    })
    .catch(err => console.error('Error fetching booking service:', err))

  // 🔹 Fetch bookings and services for select
  api.get('/bookings').then(res => {
    bookings.value = res.data.data || res.data
  }).catch(err => console.error('Error fetching bookings:', err))

  api.get('/services').then(res => {
    services.value = res.data.data || res.data
  }).catch(err => console.error('Error fetching services:', err))
})

// 🔹 Handle update submit
const handleSubmit = () => {
  api.put(`/booking-services/${id}`, {
    booking_id: bookingService.value.booking_id,
    service_id: bookingService.value.service_id,
    price: bookingService.value.price,
    quantity: bookingService.value.quantity
  })
  .then(res => {
    console.log('Booking Service updated:', res.data)
    alert('Booking Service updated successfully!')
    router.push('/booking-services') // redirect to list
  })
  .catch(err => console.error('Error updating booking service:', err))
}
</script>

<style scoped>
</style>
