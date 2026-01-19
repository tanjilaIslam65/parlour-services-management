<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import api from '@/config/api';

// User interface
interface User {
    name: string;
    email: string;
    phone: string;
    role_id: number;
}

// Role interface
interface Role {
    id: number;
    name: string;
}

const route = useRoute();
const router = useRouter();
const id = route.params.id as string;

const user = ref<User>({
    name: '',
    email: '',
    phone: '',
    role_id: 0
});

const roles = ref<Role[]>([]);
const loading = ref(true);

// 🔹 Fetch available roles
const getRoles = async () => {
    try {
        const res = await api.get('/roles');
        roles.value = res.data.data;
    } catch (err) {
        console.error('Error fetching roles:', err);
    }
};

// 🔹 Fetch user data
const getUser = async () => {
    try {
        const res = await api.get(`/users/${id}`);
        const data = res.data.data; // <-- use data from API response
        user.value.name = data.name;
        user.value.email = data.email;
        user.value.phone = data.phone;
        user.value.role_id = data.role_id ?? 0; // default to 0 if null
    } catch (err) {
        console.error('Error fetching user:', err);
    } finally {
        loading.value = false;
    }
};

// 🔹 Handle update submit
const handleSubmit = async () => {
    try {
        const res = await api.put(`/users/${id}`, {
            name: user.value.name,
            email: user.value.email,
            phone: user.value.phone,
            role_id: user.value.role_id
        });
        alert('User updated successfully!');
        router.push('/users'); // redirect to list
    } catch (err: any) {
        console.error('Error updating user:', err.response?.data || err);
        if (err.response?.status === 422) {
            alert('Validation error! Please check your input.');
        }
    }
};

// Load data on mounted
onMounted(async () => {
    await getRoles();
    await getUser();
});
</script>

<template>
    <router-link to="/users" class="btn btn-outline-dark mb-3">← Back</router-link>
    <h2>Update User</h2>

    <div v-if="loading">Loading...</div>

    <form v-else @submit.prevent="handleSubmit">
        <div class="mb-3">
            <label for="name">Name</label>
            <input type="text" id="name" class="form-control" v-model="user.name" required>
        </div>

        <div class="mb-3">
            <label for="email">Email</label>
            <input type="email" id="email" class="form-control" v-model="user.email" required>
        </div>

        <div class="mb-3">
            <label for="phone">Phone</label>
            <input type="text" id="phone" class="form-control" v-model="user.phone" required>
        </div>

        <div class="mb-3">
            <label for="role">Role</label>
            <select id="role" class="form-control" v-model="user.role_id" required>
                <option v-for="role in roles" :key="role.id" :value="role.id">
                    {{ role.name }}
                </option>
            </select>
        </div>

        <div class="mb-3">
            <button type="submit" class="btn btn-success">Update User</button>
        </div>
    </form>
</template>

<style scoped>
/* Optional styling */
</style>

