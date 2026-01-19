<template>
    <h2>Service List</h2>

    <router-link to="/services/create" class="btn btn-outline-success mb-2">
        Add New
    </router-link>

    <table class="table table-bordered">
        <thead>
            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Duration (min)</th>
                <th>Status</th>
                <th>ACTION</th>
            </tr>
        </thead>

        <tbody>
            <tr v-for="item in services" :key="item.id">
                <td>{{ item.id }}</td>
                <td>{{ item.name }}</td>
                <td>{{ item.category?.name }}</td>
                <td>{{ item.price }}</td>
                <td>{{ item.duration }}</td>
                <td>
                    <span 
                        :class="item.status === 'available' 
                            ? 'badge bg-success' 
                            : 'badge bg-danger'">
                        {{ item.status }}
                    </span>
                </td>

                <td>
                    <router-link 
                        :to="`/services/details/${item.id}`" 
                        class="btn btn-sm btn-outline-primary">
                        View
                    </router-link>

                    <router-link 
                        :to="`/services/update/${item.id}`" 
                        class="btn btn-sm btn-outline-primary">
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

interface Category {
    id: number
    name: string
}

interface Service {
    id: number
    name: string
    price: number
    duration: number
    status: string
    category?: Category
}

const services = ref<Service[]>([])

// 🔹 Fetch Services
const getServices = () => {
    api.get('/services')
        .then(res => {
            // Laravel API Resource response
            services.value = res.data.data ?? res.data
        })
        .catch(err => {
            console.error('Error fetching services', err)
        })
}

// 🔹 Load on page load
onMounted(() => {
    getServices()
})

// 🔹 Delete Service
const handleDelete = (id: number) => {
    if (confirm('Are you sure to delete this service?')) {
        api.delete(`/services/${id}`)
            .then(res => {
                console.log(res.data.message)
                getServices()
            })
            .catch(err => {
                console.error('Error deleting service', err)
            })
    }
}
</script>

<style scoped>
</style>
