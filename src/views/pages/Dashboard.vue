<template>
  <div>
    <h2>Welcome, {{ user.name }}</h2>

    <!-- Book a Service Button -->
    <button @click="showBookingForm = true">Book a Service</button>

    <!-- Booking Form Modal -->
    <BookingForm v-if="showBookingForm" @close="showBookingForm = false" @booked="fetchBookings" />

    <!-- User Bookings List -->
    <BookingList :bookings="bookings" />
  </div>
</template>

<script>
import axios from 'axios';

import BookingList from '@/views/pages/bookings/ManageBookings.vue';
import BookingForm from '@/views/pages/BookingForm.vue';

export default {
  components: { BookingForm, BookingList },
  data() {
    return {
      user: {},
      bookings: [],
      showBookingForm: false,
    };
  },
  mounted() {
    this.fetchUser();
    this.fetchBookings();
  },
  methods: {
    fetchUser() {
      axios.get('/api/user').then(res => {
        this.user = res.data;
      });
    },
    fetchBookings() {
      axios.get('/api/bookings').then(res => {
        this.bookings = res.data;
      });
    },
  },
};
</script>

