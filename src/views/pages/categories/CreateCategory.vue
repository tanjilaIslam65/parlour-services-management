<script setup lang="ts">
import { ref } from 'vue';
import api from '@/config/api';

// Category interface
interface Category {
    name: string;
    description: string;
}

const category = ref<Category>({
    name: '',
    description: ''
});

const handleSubmit = () => {
    api.post('/categories', {
        name: category.value.name,
        description: category.value.description
    })
    .then(res => {
        console.log(res.data);
    


        // reset form
        category.value.name = '';
        category.value.description = '';

        alert('Category Created Successfully!');
    })
    .catch(error => {
        console.error('Error creating category', error);
    });
};
</script>

<template>
    <div>
        <router-link to="/categories" class="btn btn-outline-dark">← Back</router-link>
        <h2>Create Category</h2>

        <form @submit.prevent="handleSubmit">
            <div class="mb-3">
                <label for="category-name">Name</label>
                <input id="category-name" type="text" class="form-control" v-model="category.name" required />
            </div>

            <div class="mb-3">
                <label for="category-description">Description</label>
                <textarea id="category-description" class="form-control" v-model="category.description"></textarea>
            </div>

            <button type="submit" class="btn btn-primary">Submit</button>
        </form>
    </div>
</template>

<style scoped>
</style>
