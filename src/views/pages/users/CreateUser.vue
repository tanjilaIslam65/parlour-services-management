<script setup lang="ts">
import { ref, onMounted } from 'vue';
import api from '@/config/api';

// User interface
interface User {
    name: string;
    email: string;
    phone: string;
    role_id: number;
    password: string;
}

const user = ref<User>({
    name: '',
    email: '',
    phone: '',
    role_id: 0, // will set default after fetching roles
    password: ''
});

// Available roles for dropdown
const roles = ref<{ id: number; name: string }[]>([]);

// 🔹 Fetch roles from API
const getRoles = () => {
    api.get('/roles')
        .then(res => {
            roles.value = res.data.data;

            // set default role_id if roles exist
            if (roles.value.length > 0 && user.value.role_id === 0) {
                user.value.role_id = roles.value[0].id;
            }
        })
        .catch(err => {
            console.error('Error fetching roles', err);
        });
};

// 🔹 Handle form submission
const handleSubmit = () => {
    api.post('/users', {
        name: user.value.name,
        email: user.value.email,
        phone: user.value.phone,
        role_id: user.value.role_id,
        password: user.value.password
    })
    .then(res => {
        console.log(res.data);

        // reset form
        user.value = {
            name: '',
            email: '',
            phone: '',
            role_id: roles.value.length > 0 ? roles.value[0].id : 0,
            password: ''
        };

        alert('User Created Successfully!');
    })
    .catch(err => {
        console.error('Error creating user', err);

        if (err.response?.status === 422) {
            console.log('Validation Errors:', err.response.data.errors);
        }
    });
};

// Load roles on mount
onMounted(() => {
    getRoles();
});
</script>

<template>
    <div>
        <router-link to="/users" class="btn btn-outline-dark mb-3">← Back</router-link>
        <h2>Create User</h2>

        <form @submit.prevent="handleSubmit">
            <div class="mb-3">
                <label for="name">Name</label>
                <input type="text" id="name" v-model="user.name" class="form-control" required>
            </div>

            <div class="mb-3">
                <label for="email">Email</label>
                <input type="email" id="email" v-model="user.email" class="form-control" required>
            </div>

            <div class="mb-3">
                <label for="phone">Phone</label>
                <input type="text" id="phone" v-model="user.phone" class="form-control" required>
            </div>

            <div class="mb-3">
                <label for="role">Role</label>
                <select id="role" v-model="user.role_id" class="form-control" required>
                    <option v-for="role in roles" :key="role.id" :value="role.id">
                        {{ role.name }}
                    </option>
                </select>
            </div>

            <div class="mb-3">
                <label for="password">Password</label>
                <input type="password" id="password" v-model="user.password" class="form-control" required>
            </div>

            <button type="submit" class="btn btn-primary">Submit</button>
        </form>
    </div>
</template>

<style scoped>
/* Optional styling */
</style>



