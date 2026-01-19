<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import api from '@/config/api';

// Booking interface
interface Booking {
    id: number;
    user_id: number;
    booking_date: string;
    booking_time: string;
    status: string;
    total_price: number;
    created_at: string;
}

const route = useRoute();
const router = useRouter();
const id = route.params.id as string;

const booking = ref<Booking | null>(null);
const loading = ref<boolean>(false);

// 🔹 Fetch single booking
onMounted(() => {
    loading.value = true;

    api.get(`/bookings/${id}`)
        .then(res => {
            booking.value = res.data; // controller returns single booking
        })
        .catch(err => {
            console.error('Error fetching booking', err);
        })
        .finally(() => {
            loading.value = false;
        });
});
</script>

<template>
    <div>
        <router-link to="/bookings" class="btn btn-outline-dark mb-3">
            ← Back
        </router-link>

        <h3>Booking Details</h3>

        <div v-if="loading">Loading...</div>

        <template v-else>
            <table v-if="booking" class="table table-bordered">
                <tr>
                    <th>ID</th>
                    <td>{{ booking.id }}</td>
                </tr>
                <tr>
                    <th>User ID</th>
                    <td>{{ booking.user_id }}</td>
                </tr>
                <tr>
                    <th>Booking Date</th>
                    <td>{{ booking.booking_date }}</td>
                </tr>
                <tr>
                    <th>Booking Time</th>
                    <td>{{ booking.booking_time }}</td>
                </tr>
                <tr>
                    <th>Status</th>
                    <td>
                        <span class="badge" :class="{
                            'bg-warning': booking.status === 'pending',
                            'bg-success': booking.status === 'confirmed',
                            'bg-danger': booking.status === 'cancelled'
                        }">{{ booking.status }}</span>
                    </td>
                </tr>
                <tr>
                    <th>Total Price</th>
                    <td>{{ booking.total_price }}</td>
                </tr>
                <tr>
                    <th>Created At</th>
                    <td>{{ booking.created_at }}</td>
                </tr>
            </table>

            <div v-else class="alert alert-warning">
                Booking not found
            </div>
        </template>

        <router-link
            v-if="booking"
            :to="`/bookings/update/${booking.id}`"
            class="btn btn-success mt-3"
        >
            Edit Booking
        </router-link>
    </div>
</template>

<style scoped>
</style>
