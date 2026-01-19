<template>
  <div>
    <router-link to="/booking-services" class="btn btn-outline-dark">← Back</router-link>
    <h2>Create Booking Service</h2>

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

      <button type="submit" class="btn btn-primary">Submit</button>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import api from '@/config/api'

// BookingService interface
interface BookingService {
  booking_id: number | null
  service_id: number | null
  price: number | null
  quantity: number
}

// Booking interface
interface Booking {
  id: number
  booking_date: string
}

// Service interface
interface Service {
  id: number
  name: string
}

const router = useRouter()

const bookingService = ref<BookingService>({
  booking_id: null,
  service_id: null,
  price: null,
  quantity: 1
})

const bookings = ref<Booking[]>([])
const services = ref<Service[]>([])

// 🔹 Fetch Bookings and Services for select options
onMounted(() => {
  api.get('/bookings').then(res => {
    bookings.value = res.data.data || res.data // depending on API response
  }).catch(err => console.error('Error fetching bookings', err))

  api.get('/services').then(res => {
    services.value = res.data.data || res.data
  }).catch(err => console.error('Error fetching services', err))
})

// 🔹 Handle form submit
const handleSubmit = () => {
  api.post('/booking-services', {
    booking_id: bookingService.value.booking_id,
    service_id: bookingService.value.service_id,
    price: bookingService.value.price,
    quantity: bookingService.value.quantity
  })
  .then(res => {
    console.log(res.data)
    alert('Booking Service Created Successfully!')

    // Reset form
    bookingService.value.booking_id = null
    bookingService.value.service_id = null
    bookingService.value.price = null
    bookingService.value.quantity = 1

    // Redirect to list page
    router.push('/booking-services')
  })
  .catch(err => {
    console.error('Error creating booking service', err)
  })
}
</script>

<style scoped>
</style>
