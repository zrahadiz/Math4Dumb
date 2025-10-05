<script setup>
import Settingnavbar from '../components/settingNavbar.vue'
</script>

<template >
    <div>
        <div class="flex justify-center my-12">
            <div>
                <Settingnavbar />
            </div>
            <div class="bg-slate-100 rounded-lg p-7 font-quicksand min-w-0 mx-12 md:w-1/2 lg:max-w-xl">
                <h2 class="font-bold text-xl">Profile Pengguna</h2>
                <hr>
                <div class="mt-3">
                    <label for="image">Foto Pengguna</label>
                    <div class="flex mt-2 space-x-4 items-center">
                        <img :src="img_url" alt="photo" class="w-12 rounded-md">
                        <input type="file" id="myfile" name="myfile" >
                    </div>
                </div>
                <div class="mt-3 space-y-1">
                    <label for="username" class="font-semibold">Username<span class="text-red-600">*</span>
                    </label><br>
                    <input name="username" type="text" @keyup.enter="changeUsername" v-model="authStore.username" class="w-9/12 md:w-80 rounded">
                </div>
                <div class="mt-3 space-y-1 ">
                    <label for="email" class="font-semibold">Email<span class="text-red-600">*</span>
                    </label><br>
                    <input name="email" type="email" v-model="authStore.email" class="bg-readonly w-9/12 md:w-80  rounded" readonly>
                    <div>
                        <p>Anda dapat mengubah alamat email melalui menu <router-link to="/settings/account" class="text-[#1a5ace]">Akun</router-link></p>
                    </div>
                </div>
                <button @click="changeUsername" class="bg-gray-800 p-3 mt-4 rounded-lg text-white font-semibold">Simpan Perubahan</button>
            </div>
        </div>
    </div>
</template>

<script>
import { useAuthStore } from '../stores/authStore';
import PostingService from '../service/PostingService';

export default {
    data(){
        return{
            authStore: useAuthStore(),
            img_url: "https://images.pexels.com/photos/771742/pexels-photo-771742.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
        }
    },
    methods:{
        async changeUsername(){
            try{
                const response = await PostingService.changeUsername({
                    newUsername: this.authStore.username
                })
                alert(response.data.payload.message)
            }catch(error){
                alert(error.response.data.payload.message)
            }
        },
    }
}
</script>

<style>

</style>