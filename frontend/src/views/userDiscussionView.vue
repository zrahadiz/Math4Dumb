<script setup>
import UserNavbar from '../components/userNavbar.vue'
</script>

<template>
    <div>
        <div class="mb-10">
            <UserNavbar />
        </div>
        <h2 class="grid justify-items-center font-mono font-bold text-4xl">Discussion</h2>
        <div v-for="item in authStore.discussion" :key="item" class="border rounded-lg m-5 font-quicksand text-sm">
            <router-link :to="{ name: 'discussionId', params:{ postId: item.discussionId}}">
                <div class="hover:bg-emerald-100 p-5">
                    <h2 class="font-semibold">{{item.username}}</h2>
                <h2>{{item.discussionGrade}}</h2>
                <p class="mt-3">{{item.discussionContent}}</p>
                </div>
                
            </router-link>
        </div>
    </div>
</template>

<script>
import { useAuthStore } from '../stores/authStore'

export default {
    data(){
        return{
            authStore: useAuthStore(),
        }
    },
}
</script>

<style>

</style>