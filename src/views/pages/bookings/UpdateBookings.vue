<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import api from '@/config/api';

// Booking interface
interface Booking {
    user_id: number | null;
    booking_date: string;
    booking_time: string;
    status: string;
    total_price: number | null;
}

const route = useRoute();
const router = useRouter();
const id = route.params.id as string;

const booking = ref<Booking>({
    user_id: null,
    booking_date: '',
    booking_time: '',
    status: 'pending',
    total_price: null
});

// 🔹 Fetch booking data on mounted
onMounted(() => {
    api.get(`/bookings/${id}`)
        .then(res => {
            booking.value = res.data; // controller returns single booking
        })
        .catch(err => {
            console.error('Error fetching booking:', err);
        });
});

// 🔹 Handle update submit
const handleSubmit = () => {
    api.put(`/bookings/${id}`, {
        booking_date: booking.value.booking_date,
        booking_time: booking.value.booking_time,
        status: booking.value.status,
        total_price: booking.value.total_price
    })
    .then(res => {
        console.log('Booking updated:', res.data);
        alert('Booking updated successfully!');
        router.push('/bookings'); // redirect to list page
    })
    .catch(err => {
        console.error('Error updating booking:', err.response?.data || err);
    });
};
</script>

<template>
    <router-link to="/bookings" class="btn btn-outline-dark">← Back</router-link>
    <h3>Update Booking</h3>

    <form @submit.prevent="handleSubmit">
        <div class="mb-3">
            <label>User ID</label>
            <input type="number" class="form-control" v-model="booking.user_id" disabled />
        </div>

        <div class="mb-3">
            <label>Booking Date</label>
            <input type="date" class="form-control" v-model="booking.booking_date" required />
        </div>

        <div class="mb-3">
            <label>Booking Time</label>
            <input type="time" class="form-control" v-model="booking.booking_time" required />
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
            <input type="number" step="0.01" class="form-control" v-model="booking.total_price" required />
        </div>

        <div class="mb-3">
            <button type="submit" class="btn btn-success">Update</button>
        </div>
    </form>
</template>

<style scoped>
</style>
