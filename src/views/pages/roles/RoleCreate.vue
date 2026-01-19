<script setup lang="ts">
import { ref } from 'vue';
import api from '@/config/api';

// Role interface
interface Role {
    name: string;
    description: string;
}

const role = ref<Role>({
    name: '',
    description: ''
});

const handleSubmit = () => {
    api.post('/roles', {
        name: role.value.name,
        description: role.value.description
    })
    .then(res => {
        console.log(res.data);

        // reset form
        role.value.name = '';
        role.value.description = '';

        alert('Role Created Successfully!');
    })
    .catch(error => {
        console.error('Error creating role', error);
    });
};
</script>



<template>
    <div>
     <router-link to="/roles" class="btn btn-outline-dark">← Back</router-link>
        <h2>Create Role</h2>

        <form @submit.prevent="handleSubmit">
            <div class="mb-3">
                <label>Name</label>
                <input type="text" class="form-control" v-model="role.name">
            </div>

            <div class="mb-3">
                <label>Description</label>
                <textarea class="form-control" v-model="role.description"></textarea>
            </div>

            <button type="submit" class="btn btn-primary">Submit</button>
        </form>
    </div>
</template>


<style scoped>
</style>

