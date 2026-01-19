<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import api from '@/config/api';

// User interface
interface User {
    id: number;
    name: string;
    email: string;
    phone: string;
    role: { id: number; name: string } | null; // role can be null
}

const route = useRoute();
const router = useRouter();
const id = route.params.id as string;

const user = ref<User | null>(null);
const loading = ref<boolean>(true);

// 🔹 Fetch user data
const getUser = () => {
    api.get(`/users/${id}`)
        .then(res => {
            user.value = res.data.data; // <-- use data from API response
        })
        .catch(err => {
            console.error('Error fetching user:', err);
        })
        .finally(() => {
            loading.value = false;
        });
};

onMounted(() => {
    getUser();
});
</script>

<template>
    <div>
        <router-link to="/users" class="btn btn-outline-dark mb-3">← Back</router-link>
        <h2>User Details</h2>

        <div v-if="loading">Loading...</div>

        <div v-else>
            <div v-if="user">
                <table class="table table-bordered">
                    <tr>
                        <th>ID</th>
                        <td>{{ user.id }}</td>
                    </tr>
                    <tr>
                        <th>Name</th>
                        <td>{{ user.name }}</td>
                    </tr>
                    <tr>
                        <th>Email</th>
                        <td>{{ user.email }}</td>
                    </tr>
                    <tr>
                        <th>Phone</th>
                        <td>{{ user.phone }}</td>
                    </tr>
                    <tr>
                        <th>Role</th>
                        <td>{{ user.role?.name ?? 'No Role' }}</td>
                    </tr>
                </table>
            </div>

            <div v-else class="alert alert-warning">
                User not found.
            </div>
        </div>
    </div>
</template>

<style scoped>
/* Optional styling */
</style>


