<script setup lang="ts">
import { ref } from 'vue';
import api from '@/config/api';

// User interface
interface User {
    name: string;
    email: string;
    phone: string;
    role_id: number;
}

const user = ref<User>({
    name: '',
    email: '',
    phone: '',
    role_id: 1 // Default role_id, change it accordingly
});

// Available roles for selection (to be fetched from API)
const roles = ref<{ id: number; name: string }[]>([]);

// Fetch roles from API for the dropdown
const getRoles = () => {
    api.get('/roles')
        .then(res => {
            roles.value = res.data.data; // assuming the response data has roles
        })
        .catch(error => {
            console.error('Error fetching roles', error);
        });
};

// Handle form submission
const handleSubmit = () => {
    api.post('/users', {
        name: user.value.name,
        email: user.value.email,
        phone: user.value.phone,
        role_id: user.value.role_id,
    })
    .then(res => {
        console.log(res.data);

        // reset form
        user.value.name = '';
        user.value.email = '';
        user.value.phone = '';
        user.value.role_id = 1; // Default role

        alert('User Created Successfully!');
    })
    .catch(error => {
        console.error('Error creating user', error);
    });
};

// Load roles on page load
onMounted(() => {
    getRoles();
});
</script>

<template>
    <div>
    
        <router-link to="/users" class="btn btn-outline-dark">← Back</router-link>
        <h2>Create User</h2>

        <form @submit.prevent="handleSubmit">
            <div class="mb-3">
                <label>Name</label>
                <input type="text" class="form-control" v-model="user.name">
            </div>

            <div class="mb-3">
                <label>Email</label>
                <input type="email" class="form-control" v-model="user.email">
            </div>

            <div class="mb-3">
                <label>Phone</label>
                <input type="text" class="form-control" v-model="user.phone">
            </div>

            <div class="mb-3">
                <label>Role</label>
                <select class="form-control" v-model="user.role_id">
                    <option v-for="role in roles" :key="role.id" :value="role.id">
                        {{ role.name }}
                    </option>
                </select>
            </div>

            <button type="submit" class="btn btn-primary">Submit</button>
        </form>
    </div>
</template>

<style scoped>
</style>
