<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import api from '@/config/api';

// Category interface
interface Category {
    id: number;
    name: string;
    description: string;
}

const route = useRoute();
const router = useRouter();
const id = route.params.id as string;

const category = ref<Category | null>(null);
const loading = ref<boolean>(false);

// 🔹 Fetch single category
onMounted(() => {
    loading.value = true;

    api.get(`/categories/${id}`)
        .then(res => {
            category.value = res.data.data; // Laravel response
        })
        .catch(err => {
            console.error('Error fetching category', err);
        })
        .finally(() => {
            loading.value = false;
        });
});
</script>

<template>
    <div>
        <router-link to="/categories" class="btn btn-outline-dark mb-3">
            ← Back
        </router-link>

        <h3>Category Details</h3>

        <div v-if="loading">Loading...</div>

        <!-- IMPORTANT FIX -->
        <template v-else>
            <table v-if="category" class="table table-bordered">
                <tr>
                    <th>ID</th>
                    <td>{{ category.id }}</td>
                </tr>
                <tr>
                    <th>Name</th>
                    <td>{{ category.name }}</td>
                </tr>
                <tr>
                    <th>Description</th>
                    <td>{{ category.description }}</td>
                </tr>
            </table>

            <div v-else class="alert alert-warning">
                Category not found
            </div>
        </template>

        <router-link
            v-if="category"
            :to="`/categories/update/${category.id}`"
            class="btn btn-success mt-3"
        >
            Edit Category
        </router-link>
    </div>
</template>

<style scoped>
</style>
