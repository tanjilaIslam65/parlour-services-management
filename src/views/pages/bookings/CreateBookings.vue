<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import api from '@/config/api'

// Booking interface
interface Booking {
    user_id: number | null
    booking_date: string
    booking_time: string
    status: string
    total_price: number | null
}

const router = useRouter()

const booking = ref<Booking>({
    user_id: null,
    booking_date: '',
    booking_time: '',
    status: 'pending',
    total_price: null
})

const handleSubmit = () => {
    api.post('/bookings', {
        user_id: booking.value.user_id,
        booking_date: booking.value.booking_date,
        booking_time: booking.value.booking_time,
        status: booking.value.status,
        total_price: booking.value.total_price
    })
    .then(res => {
        console.log(res.data)

        // reset form
        booking.value.user_id = null
        booking.value.booking_date = ''
        booking.value.booking_time = ''
        booking.value.status = 'pending'
        booking.value.total_price = null

        alert('Booking Created Successfully!')

        // redirect to booking list page
        router.push('/bookings')
    })
    .catch(error => {
        console.error('Error creating booking', error)
    })
}
</script>

<template>
    <div>
        <router-link to="/bookings" class="btn btn-outline-dark">← Back</router-link>
        <h2>Create Booking</h2>

        <form @submit.prevent="handleSubmit">
            <div class="mb-3">
                <label>User ID</label>
                <input
                    type="number"
                    class="form-control"
                    v-model="booking.user_id"
                    required
                />
            </div>

            <div class="mb-3">
                <label>Booking Date</label>
                <input
                    type="date"
                    class="form-control"
                    v-model="booking.booking_date"
                    required
                />
            </div>

            <div class="mb-3">
                <label>Booking Time</label>
                <input
                    type="time"
                    class="form-control"
                    v-model="booking.booking_time"
                    required
                />
            </div>

            <div class="mb-3">
                <label>Status</label>
                <select class="form-control" v-model="booking.status">
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="cancelled">Cancelled</option>
                </select>
            </div>

            <div class="mb-3">
                <label>Total Price</label>
                <input
                    type="number"
                    step="0.01"
                    class="form-control"
                    v-model="booking.total_price"
                    required
                />
            </div>

            <button type="submit" class="btn btn-primary">
                Submit
            </button>
        </form>
    </div>
</template>

<style scoped>
</style>
