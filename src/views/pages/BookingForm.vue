<template>
  <div class="booking-form">
    <h3>Book a Service</h3>

    <form @submit.prevent="submitBooking">
      
      <!-- Categories + Services -->
      <div v-for="category in categories" :key="category.id">
        <h4>{{ category.name }}</h4>

        <div v-for="service in category.services" :key="service.id">
          <label>
            <input type="checkbox" :value="service.id" v-model="selectedServices">
            {{ service.name }} ({{ service.price }})
          </label>

          <input 
            type="number" 
            v-model.number="quantities[service.id]" 
            min="1" 
            v-if="selectedServices.includes(service.id)" 
          />
        </div>
      </div>

      <!-- Booking Date & Time -->
      <div>
        <label>Booking Date:</label>
        <input type="date" v-model="booking_date" required>
      </div>

      <div>
        <label>Booking Time:</label>
        <input type="time" v-model="booking_time" required>
      </div>

      <!-- Submit -->
      <button type="submit">Book Now</button>
      <button type="button" @click="$emit('close')">Cancel</button>
    </form>

    <!-- Success / Error Message -->
    <div v-if="message" :class="{'success': success, 'error': !success}">
      {{ message }}
    </div>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  name: 'BookingForm',
  data() {
    return {
      categories: [],
      selectedServices: [],
      quantities: {},
      booking_date: '',
      booking_time: '',
      message: '',
      success: true,
    };
  },
  mounted() {
    // Load categories with services from API
    axios.get('/api/categories-with-services')
      .then(res => {
        this.categories = res.data;
      })
      .catch(err => {
        console.error(err);
      });
  },
  methods: {
    submitBooking() {
      if(this.selectedServices.length === 0){
        this.message = 'Please select at least one service';
        this.success = false;
        return;
      }

      // Prepare services payload
      const services = this.selectedServices.map(id => ({
        id,
        quantity: this.quantities[id] || 1
      }));

      axios.post('/api/bookings', {
        services,
        booking_date: this.booking_date,
        booking_time: this.booking_time,
      })
      .then(() => {
        this.message = 'Booking submitted! Pending approval.';
        this.success = true;
        this.selectedServices = [];
        this.quantities = {};
        this.booking_date = '';
        this.booking_time = '';
        this.$emit('booked'); // parent can refresh bookings list
        this.$emit('close');  // close the form modal
      })
      .catch(err => {
        this.message = 'Something went wrong. Please try again.';
        this.success = false;
        console.error(err);
      });
    }
  }
};
</script>

<style scoped>
.booking-form {
  border: 1px solid #ccc;
  padding: 20px;
  background: #fdfdfd;
}
.success { color: green; }
.error { color: red; }
</style>
