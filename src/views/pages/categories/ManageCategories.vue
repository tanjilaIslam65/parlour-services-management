<template>
    <h2>Category List</h2>
    <router-link to="/categories/create" class="btn btn-outline-success mb-2">Add New</router-link>
   
    <table class="table table-bordered">
        <thead>
            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Description</th>
                <th>ACTION</th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="item in categories" :key="item.id">
                <td>{{ item.id }}</td>
                <td>{{ item.name }}</td>
                <td>{{ item.description }}</td>

                <td>
                    <router-link :to="`categories/details/${item.id}`" class="btn btn-sm btn-outline-primary">View</router-link>
                    <router-link :to="`categories/update/${item.id}`" class="btn btn-sm btn-outline-primary">Edit</router-link>

                    <button @click="handleDelete(item.id)" 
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
import { ref, onMounted } from 'vue';
import api from '@/config/api';

interface Category {
    id: number;
    name: string;
    description: string;
}

const categories = ref<Category[]>([]);

// 🔹 Fetch Categories
const getCategories = () => {
    api.get('/categories')
        .then(res => {
            // ✅ Laravel response structure
            categories.value = res.data.data;
        })
        .catch(err => {
            console.error('Error fetching categories', err);
        });
};

// 🔹 Load categories on page load
onMounted(() => {
    getCategories();
});

// 🔹 Delete Category
const handleDelete = (id: number) => {
    if (confirm('Are you sure to delete this category?')) {
        api.delete(`/categories/${id}`)
            .then(res => {
                console.log(res.data.message);
                getCategories(); // refresh list
            })
            .catch(err => {
                console.error('Error deleting category', err);
            });
    }
};
</script>

<style scoped>
</style>
