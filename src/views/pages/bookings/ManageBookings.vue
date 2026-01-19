<template>
    <h2>Booking List</h2>

    <router-link to="/bookings/create" class="btn btn-outline-success mb-2">
        Add New Booking
    </router-link>

    <table class="table table-bordered">
        <thead>
            <tr>
                <th>ID</th>
                <th>User ID</th>
                <th>Booking Date</th>
                <th>Booking Time</th>
                <th>Status</th>
                <th>Total Price</th>
                <th>Created At</th>
                <th>ACTION</th>
            </tr>
        </thead>

        <tbody>
            <tr v-for="item in bookings" :key="item.id">
                <td>{{ item.id }}</td>
                <td>{{ item.user_id }}</td>
                <td>{{ item.booking_date }}</td>
                <td>{{ item.booking_time }}</td>
                <td>
                    <span class="badge bg-info">{{ item.status }}</span>
                </td>
                <td>{{ item.total_price }}</td>
                <td>{{ item.created_at }}</td>

                <td>
                    <router-link
                        :to="`/bookings/details/${item.id}`"
                        class="btn btn-sm btn-outline-primary me-1">
                        View
                    </router-link>

                    <router-link
                        :to="`/bookings/update/${item.id}`"
                        class="btn btn-sm btn-outline-warning me-1">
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

interface Booking {
    id: number
    user_id: number
    booking_date: string
    booking_time: string
    status: string
    total_price: number
    created_at: string
}

const bookings = ref<Booking[]>([])

// 🔹 Fetch Bookings
const getBookings = () => {
    api.get('/bookings')
        .then(res => {
            console.log(res.data) // ✅ debug
            bookings.value = res.data // ✅ use res.data directly
        })
        .catch(err => {
            console.error('Error fetching bookings', err)
        })
}

// 🔹 Load data on mount
onMounted(() => {
    getBookings()
})

// 🔹 Delete Booking
const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this booking?')) {
        api.delete(`/bookings/${id}`)
            .then(res => {
                console.log(res.data.message)
                getBookings()
            })
            .catch(err => {
                console.error('Error deleting booking', err)
            })
    }
}
</script>

<style scoped>
</style>

