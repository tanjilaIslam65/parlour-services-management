<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import api from '@/config/api';

// Role interface
interface Role {
    name: string;
    description: string;
}

const route = useRoute();
const router = useRouter();
const id = route.params.id as string;

const role = ref<Role>({
    name: '',
    description: ''
});

// 🔹 Fetch role data on mounted
onMounted(() => {
    api.get(`/roles/${id}`)
        .then(res => {
            role.value = res.data.data; // Laravel response
        })
        .catch(err => {
            console.error('Error fetching role:', err);
        });
});

// 🔹 Handle update submit
const handleSubmit = () => {
    api.put(`/roles/${id}`, {
        name: role.value.name,
        description: role.value.description
    })
    .then(res => {
        console.log('Role updated:', res.data);
        alert('Role updated successfully!');
        router.push('/roles'); // redirect to list page
    })
    .catch(err => {
        console.error('Error updating role:', err.response?.data || err);
    });
};
</script>
<template>
    <router-link to="/roles" class="btn btn-outline-dark">← Back</router-link>
    <h3>Update Role</h3>

    <form @submit.prevent="handleSubmit">
        <div class="mb-3">
            <label for="">Name</label>
            <input type="text" class="form-control" v-model="role.name">
        </div>

        <div class="mb-3">
            <label for="">Description</label>
            <textarea class="form-control" v-model="role.description"></textarea>
        </div>

        <div class="mb-3">
            <button class="btn btn-success">Update</button>
        </div>
    </form>
</template>
<style scoped>
</style>
