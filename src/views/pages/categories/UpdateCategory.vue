<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import api from '@/config/api';

// Category interface
interface Category {
    name: string;
    description: string;
}

const route = useRoute();
const router = useRouter();
const id = route.params.id as string;

const category = ref<Category>({
    name: '',
    description: ''
});

// 🔹 Fetch category data on mounted
onMounted(() => {
    api.get(`/categories/${id}`)
        .then(res => {
            category.value = res.data.data; // Laravel response
        })
        .catch(err => {
            console.error('Error fetching category:', err);
        });
});

// 🔹 Handle update submit
const handleSubmit = () => {
    api.put(`/categories/${id}`, {
        name: category.value.name,
        description: category.value.description
    })
    .then(res => {
        console.log('Category updated:', res.data);
        alert('Category updated successfully!');
        router.push('/categories'); // redirect to list page
    })
    .catch(err => {
        console.error('Error updating category:', err.response?.data || err);
    });
};
</script>

<template>
    <router-link to="/categories" class="btn btn-outline-dark">← Back</router-link>
    <h3>Update Category</h3>

    <form @submit.prevent="handleSubmit">
        <div class="mb-3">
            <label for="category-name">Name</label>
            <input type="text" id="category-name" class="form-control" v-model="category.name" required />
        </div>

        <div class="mb-3">
            <label for="category-description">Description</label>
            <textarea id="category-description" class="form-control" v-model="category.description"></textarea>
        </div>

        <div class="mb-3">
            <button class="btn btn-success">Update</button>
        </div>
    </form>
</template>

<style scoped>
</style>
