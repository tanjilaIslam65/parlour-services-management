<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import api from '@/config/api';

// Role interface
interface Role {
    id: number;
    name: string;
    description: string;
}

const route = useRoute();
const router = useRouter();
const id = route.params.id as string;

const role = ref<Role | null>(null);
const loading = ref<boolean>(false);

// 🔹 Fetch single role
onMounted(() => {
    loading.value = true;

    api.get(`/roles/${id}`)
        .then(res => {
            role.value = res.data.data; // Laravel response
        })
        .catch(err => {
            console.error('Error fetching role', err);
        })
        .finally(() => {
            loading.value = false;
        });
});
</script>

<template>
    <div>
        <router-link to="/roles" class="btn btn-outline-dark mb-3">
            ← Back
        </router-link>

        <h3>Role Details</h3>

        <div v-if="loading">Loading...</div>

        <!-- IMPORTANT FIX -->
        <template v-else>
            <table v-if="role" class="table table-bordered">
                <tr>
                    <th>ID</th>
                    <td>{{ role.id }}</td>
                </tr>
                <tr>
                    <th>Name</th>
                    <td>{{ role.name }}</td>
                </tr>
                <tr>
                    <th>Description</th>
                    <td>{{ role.description }}</td>
                </tr>
            </table>

            <div v-else class="alert alert-warning">
                Role not found
            </div>
        </template>

        <router-link
            v-if="role"
            :to="`/roles/update/${role.id}`"
            class="btn btn-success mt-3"
        >
            Edit Role
        </router-link>
    </div>
</template>

<style scoped>
</style>
