<script setup>
import UserNavbar from '../components/userNavbar.vue'
</script>

<template>
    <div>
        <div class="mb-10">
            <UserNavbar />
        </div>
        <h2 class="grid justify-items-center font-mono font-bold text-4xl">Bookmarks</h2>
        <div v-for="item in authStore.bookmarks" :key="item" class="flex justify-center my-5 font-quicksand font-semibold">
            <router-link :to="item.bookmarksLink" class="grid bg-teal-200 hover:bg-teal-300 rounded-lg w-4/12 p-4 break-all">
                {{item.bookmarksTitle}}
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