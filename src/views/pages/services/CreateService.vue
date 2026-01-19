<script setup lang="ts">
import { ref, onMounted } from 'vue'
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

// 🔹 Form State
const service = ref<Service>({
    name: '',
    category_id: '',
    description: '',
    price: '',
    duration: '',
    status: 'available'
})

// 🔹 Categories List
const categories = ref<Category[]>([])

// 🔹 Fetch Categories
const getCategories = () => {
    api.get('/categories')
        .then(res => {
            categories.value = res.data.data ?? res.data
        })
        .catch(err => {
            console.error('Error fetching categories', err)
        })
}

onMounted(() => {
    getCategories()
})

// 🔹 Submit Form
const handleSubmit = () => {
    api.post('/services', service.value)
        .then(res => {
            console.log(res.data)

            // reset form
            service.value = {
                name: '',
                category_id: '',
                description: '',
                price: '',
                duration: '',
                status: 'available'
            }

            alert('Service Created Successfully!')
        })
        .catch(error => {
            console.error('Error creating service', error)
        })
}
</script>

<template>
    <div>
        <router-link to="/services" class="btn btn-outline-dark">
            ← Back
        </router-link>

        <h2>Create Service</h2>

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

            <button type="submit" class="btn btn-primary">
                Submit
            </button>

        </form>
    </div>
</template>

<style scoped>
</style>
