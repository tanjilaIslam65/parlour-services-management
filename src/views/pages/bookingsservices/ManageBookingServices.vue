<template>
    <h2>Booking Services List</h2>
    
    <router-link to="/booking-services/create" class="btn btn-outline-success mb-2">
        Add New Booking Service
    </router-link>

    <table class="table table-bordered">
        <thead>
            <tr>
                <th>ID</th>
                <th>Booking ID</th>
                <th>Service Name</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>ACTION</th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="item in bookingServices" :key="item.id">
                <td>{{ item.id }}</td>
                <td>{{ item.booking_id }}</td>
                <td>{{ item.service?.name || 'N/A' }}</td>
                <td>{{ item.price }}</td>
                <td>{{ item.quantity }}</td>
                <td>
                    <router-link :to="`/booking-services/details/${item.id}`" class="btn btn-sm btn-outline-primary">
                        View
                    </router-link>

                    <router-link :to="`/booking-services/update/${item.id}`" class="btn btn-sm btn-outline-primary">
                        Edit
                    </router-link>

                    <button 
                        @click="handleDelete(item.id)" 
                        type="button" 
                        class="btn btn-sm btn-outline-danger">
                        <i class="fa-solid fa-trash"></i> Delete
                    </button>
                </td>
            </tr>
        </tbody>
    </table>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import api from '@/config/api'

interface BookingService {
    id: number
    booking_id: number
    service_id: number
    price: number
    quantity: number
    service?: {
        id: number
        name: string
    }
}

const bookingServices = ref<BookingService[]>([])

// 🔹 Fetch Booking Services
const getBookingServices = () => {
    api.get('/booking-services')
        .then(res => {
            bookingServices.value = res.data
        })
        .catch(err => {
            console.error('Error fetching booking services', err)
        })
}

// 🔹 Load data on mount
onMounted(() => {
    getBookingServices()
})

// 🔹 Delete Booking Service
const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this booking service?')) {
        api.delete(`/booking-services/${id}`)
            .then(res => {
                console.log(res.data.message)
                getBookingServices() // refresh list
            })
            .catch(err => {
                console.error('Error deleting booking service', err)
            })
    }
}
</script>

<style scoped>
</style>
