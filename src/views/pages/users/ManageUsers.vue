<template>
    <h2>User List</h2>
    <router-link to="/users/create">Add New User</router-link>

    <table class="table table-border">
        <thead>
            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Role</th> <!-- Role Name -->
                <th>ACTION</th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="user in users" :key="user.id">
                <td>{{ user.id }}</td>
                <td>{{ user.name }}</td>
                <td>{{ user.email }}</td>
                <td>{{ user.phone }}</td>
                <!-- Safe role name display -->
                <td>{{ user.role?.name ?? 'No Role' }}</td>

                <td>
                    <router-link :to="`/users/details/${user.id}`" class="btn btn-sm btn-outline-primary">View</router-link>
                    <router-link :to="`/users/update/${user.id}`" class="btn btn-sm btn-outline-primary">Edit</router-link>

                    <button @click="handleDelete(user.id)" 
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

interface User {
    id: number;
    name: string;
    email: string;
    phone: string;
    role: { name: string } | null; // role can be null
}

const users = ref<User[]>([]);

// 🔹 Fetch Users
const getUsers = () => {
    api.get('/users') // Backend should return users with role
        .then(res => {
            users.value = res.data.data;
        })
        .catch(err => {
            console.error('Error fetching users', err);
        });
};

// 🔹 Load users on page load
onMounted(() => {
    getUsers();
});

// 🔹 Delete User
const handleDelete = (id: number) => {
    if (confirm('Are you sure to delete this user?')) {
        api.delete(`/users/${id}`)
            .then(res => {
                console.log(res.data.message);
                getUsers(); // Refresh list after deletion
            })
            .catch(err => {
                console.error('Error deleting user', err);
            });
    }
};
</script>

<style scoped>
/* Optional styling */
</style>
