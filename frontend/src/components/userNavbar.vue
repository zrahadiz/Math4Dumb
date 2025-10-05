<template>
    <div>
        <div class="bg-zinc-800">
            <section class="block sm:flex sm:flex-row mx-11 px-6 py-14">
                <div>
                    <div class="w-32 h-32">
                        <img :src="img_url" alt="photoProfile" class="w-full h-full rounded-full">
                    </div>
                    <router-link to="" class="bg-white rounded-full w-8 h-8 absolute top-64 left-[10.5rem] border border-zinc-800 grid place-items-center">
                        <img :src="editSVG" alt="editLogo" class="w-4">
                    </router-link>
                </div>
                <div class="font-quicksand text-white ml-0 mt-4 sm:ml-14 sm:mt-0 sm:grid sm:place-content-center">
                    <h2 class="font-semibold text-3xl">{{authStore.username}}</h2>
                    <div class="flex space-x-1 text-sm">
                        <svg class="w-3 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="springgreen" viewBox="0 0 20 20">
                            <path d="M10 0a10 10 0 1 0 10 10A10.011 10.011 0 0 0 10 0Zm3.982 13.982a1 1 0 0 1-1.414 0l-3.274-3.274A1.012 1.012 0 0 1 9 10V6a1 1 0 0 1 2 0v3.586l2.982 2.982a1 1 0 0 1 0 1.414Z"/>
                        </svg><span>Bergabung sejak {{authStore.createdAt}}</span>    
                    </div>
                </div>
            </section>
        </div>
        <div class="mt-4">
            <ul class="flex justify-center font-quicksand text-lg">
                <li>
                    <router-link to="/user/bookmarks" class="px-5 py-2 hover:bg-slate-100">Bookmarks<span class="font-semibold ml-2">{{authStore.totalBookmarks}}</span></router-link>
                </li>
                <li class="ml-2">
                    <router-link to="/user/discussion" class="px-5 py-2 hover:bg-slate-100">Discussion<span class="font-semibold ml-2">{{authStore.totalDiscussion}}</span></router-link>
                </li>
            </ul>
        </div>
    </div>
</template>

<script>
import editSVG from '../assets/editIcon.svg'
import { useAuthStore } from '../stores/authStore'

export default {
    data(){
        return{
            img_url: "https://images.pexels.com/photos/771742/pexels-photo-771742.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
            userYearCreated: 2022,
            authStore: useAuthStore(),
            editSVG,
        }
    }
}
</script>

<style>

</style>