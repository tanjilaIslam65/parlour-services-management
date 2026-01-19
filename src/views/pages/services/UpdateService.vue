<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '@/config/api'

// 🔹 Interfaces
interface Category {
    id: number
    name: string
}

interface Service {
    name: string
    category_id: number | ''
    description: string
    price: number | ''
    duration: number | ''
    status: string
}

const route = useRoute()
const router = useRouter()
const id = route.params.id as string

const service = ref<Service>({
    name: '',
    category_id: '',
    description: '',
    price: '',
    duration: '',
    status: 'available'
})

const categories = ref<Category[]>([])

// 🔹 Fetch categories
const getCategories = () => {
    api.get('/categories')
        .then(res => {
            categories.value = res.data.data ?? res.data
        })
        .catch(err => {
            console.error('Error fetching categories:', err)
        })
}

// 🔹 Fetch service data
const getService = () => {
    api.get(`/services/${id}`)
        .then(res => {
            const data = res.data.data ?? res.data
            service.value = {
                name: data.name,
                category_id: data.category_id,
                description: data.description,
                price: data.price,
                duration: data.duration,
                status: data.status
            }
        })
        .catch(err => {
            console.error('Error fetching service:', err)
        })
}

onMounted(() => {
    getCategories()
    getService()
})

// 🔹 Handle update submit
const handleSubmit = () => {
    api.put(`/services/${id}`, service.value)
        .then(res => {
            console.log('Service updated:', res.data)
            alert('Service updated successfully!')
            router.push('/services')
        })
        .catch(err => {
            console.error('Error updating service:', err.response?.data || err)
        })
}
</script>

<template>
    <router-link to="/services" class="btn btn-outline-dark">
        ← Back
    </router-link>

    <h3>Update Service</h3>

    <form @submit.prevent="handleSubmit">

        <div class="mb-3">
            <label>Service Name</label>
            <input 
                type="text" 
                class="form-control" 
                v-model="service.name" 
                required 
            />
        </div>

        <div class="mb-3">
            <label>Category</label>
            <select 
                class="form-control" 
                v-model="service.category_id" 
                required>
                <option value="">Select Category</option>
                <option 
                    v-for="cat in categories" 
                    :key="cat.id" 
                    :value="cat.id">
                    {{ cat.name }}
                </option>
            </select>
        </div>

        <div class="mb-3">
            <label>Description</label>
            <textarea 
                class="form-control" 
                v-model="service.description">
            </textarea>
        </div>

        <div class="mb-3">
            <label>Price</label>
            <input 
                type="number" 
                class="form-control" 
                v-model="service.price" 
                required 
            />
        </div>

        <div class="mb-3">
            <label>Duration (minutes)</label>
            <input 
                type="number" 
                class="form-control" 
                v-model="service.duration" 
                required 
            />
        </div>

        <div class="mb-3">
            <label>Status</label>
            <select 
                class="form-control" 
                v-model="service.status">
                <option value="available">Available</option>
                <option value="not_available">Not Available</option>
            </select>
        </div>

        <div class="mb-3">
            <button class="btn btn-success">
                Update
            </button>
        </div>

    </form>
</template>

<style scoped>
</style>
