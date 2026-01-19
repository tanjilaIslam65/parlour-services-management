<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import api from '@/config/api'

// 🔹 Interfaces
interface Category {
    id: number
    name: string
}

interface Service {
    id: number
    name: string
    description: string
    price: number
    duration: number
    status: string
    category?: Category
}

const route = useRoute()
const id = route.params.id as string

const service = ref<Service | null>(null)
const loading = ref<boolean>(false)

// 🔹 Fetch single service
onMounted(() => {
    loading.value = true

    api.get(`/services/${id}`)
        .then(res => {
            service.value = res.data.data ?? res.data
        })
        .catch(err => {
            console.error('Error fetching service', err)
        })
        .finally(() => {
            loading.value = false
        })
})
</script>

<template>
    <div>
        <router-link to="/services" class="btn btn-outline-dark mb-3">
            ← Back
        </router-link>

        <h3>Service Details</h3>

        <div v-if="loading">Loading...</div>

        <template v-else>
            <table v-if="service" class="table table-bordered">
                <tr>
                    <th>ID</th>
                    <td>{{ service.id }}</td>
                </tr>

                <tr>
                    <th>Name</th>
                    <td>{{ service.name }}</td>
                </tr>

                <tr>
                    <th>Category</th>
                    <td>{{ service.category?.name }}</td>
                </tr>

                <tr>
                    <th>Description</th>
                    <td>{{ service.description }}</td>
                </tr>

                <tr>
                    <th>Price</th>
                    <td>{{ service.price }}</td>
                </tr>

                <tr>
                    <th>Duration (minutes)</th>
                    <td>{{ service.duration }}</td>
                </tr>

                <tr>
                    <th>Status</th>
                    <td>
                        <span 
                            :class="service.status === 'available' 
                                ? 'badge bg-success' 
                                : 'badge bg-danger'">
                            {{ service.status }}
                        </span>
                    </td>
                </tr>
            </table>

            <div v-else class="alert alert-warning">
                Service not found
            </div>
        </template>

        <router-link
            v-if="service"
            :to="`/services/update/${service.id}`"
            class="btn btn-success mt-3"
        >
            Edit Service
        </router-link>
    </div>
</template>

<style scoped>
</style>

