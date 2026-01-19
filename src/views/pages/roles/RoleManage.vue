<template>
    <h2>Role List</h2>
    <router-link to="/roles/create">Add New</router-link>
   

    <table class="table table-border">
        <thead>
            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Description</th>
                <th>ACTION</th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="item in roles" :key="item.id">
                <td>{{ item.id }}</td>
                <td>{{ item.name }}</td>
                <td>{{ item.description }}</td>

                <td>
                    
                    <router-link :to="`roles/details/${item.id}`" class="btn btn-sm btn-outline-primary">View</router-link>
                    <router-link :to="`roles/update/${item.id}`" class="btn btn-sm btn-outline-primary">Edit</router-link> 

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

interface Role {
    id: number;
    name: string;
    description: string;
}

const roles = ref<Role[]>([]);

// 🔹 Fetch Roles
const getRoles = () => {
    api.get('/roles')
        .then(res => {
            // ✅ Laravel response structure
            roles.value = res.data.data;
        })
        .catch(err => {
            console.error('Error fetching roles', err);
        });
};

// 🔹 Load roles on page load
onMounted(() => {
    getRoles();
});

// 🔹 Delete Role
const handleDelete = (id: number) => {
    if (confirm('Are you sure to delete?')) {
        api.delete(`/roles/${id}`)
            .then(res => {
                console.log(res.data.message);
                getRoles(); // refresh list
            })
            .catch(err => {
                console.error('Error deleting role', err);
            });
    }
};
</script>



<style scoped>
</style>

