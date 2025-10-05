<script setup>
import Settingnavbar from '../components/settingNavbar.vue'
</script>

<template>
    <div>
        <div class="flex justify-center my-12">
            <div>
                <Settingnavbar />
            </div>
            <div class="min-w-0 mx-12 md:w-1/2 lg:max-w-xl font-quicksand">
                <div class="bg-slate-100 rounded-lg p-7">
                    <h2 class=" font-bold text-xl">Ubah Email</h2>
                    <hr>
                    <div class="mt-3">
                        <label for="email" class="font-semibold">Email<span class="text-red-600">*</span>
                        </label><br>
                        <input name="email" type="email" v-model="newEmail" class="w-9/12 md:w-80  rounded">
                        <div class="my-3">
                            <p>Email akan berubah ketika Anda sudah menekan link verifikasi yang dikirimkan ke email baru Anda.</p>
                        </div>
                        <button @click="changeEmail" class="bg-gray-800 p-3 rounded-lg text-white font-semibold">Ubah Email</button>
                    </div>
                </div>
                <div class="bg-slate-100 rounded-lg p-7 mt-12">
                    <h2 class=" font-bold text-xl">Ubah Password</h2>
                    <hr>
                    <div class="mt-3">
                        <div>
                            <label for="passBaru" class="font-semibold">Password Baru<span class="text-red-600">*</span>
                            </label><br>
                            <div class="flex">
                                <input v-if="showPassword == false" name="passBaru" type="password" placeholder="Masukan password baru" v-model="passBaru" dir="ltr" class="w-9/12 md:w-80 rounded-s-lg border-slate-500">

                                <input v-if="showPassword == true" name="passBaru" type="text" placeholder="Masukan password baru" v-model="passBaru" dir="ltr" class="w-9/12 md:w-80 rounded-s-lg border-slate-500">

                                <button @click="showPassword = !showPassword" dir="rtl" class="bg-white border border-slate-500 p-2 rounded-s-lg">
                                    <img v-if="showPassword == false" :src="eyeOpenSVG" class=" w-5 "/>
                                    <img v-if="showPassword == true" :src="eyeCloseSVG" class=" w-5 "/>
                                </button>
                            </div>
                            <div class="my-2">
                                <p>Gunakan minimal 8 karakter dengan kombinasi huruf dan angka</p>
                            </div>
                        </div>
                        <div>
                            <label for="passUlang" class="font-semibold">Konfirmasi Password Baru<span class="text-red-600">*</span>
                            </label><br>
                            <div class="flex">
                                <input v-if="showRepeatPassword == false" name="passUlang" type="password" placeholder="Konformasi password" v-model="passUlang" class="w-9/12 md:w-80 rounded-s-lg border-slate-500">

                                <input v-if="showRepeatPassword == true" name="passUlang" type="text" placeholder="Konformasi password" v-model="passUlang" class="w-9/12 md:w-80 rounded-s-lg border-slate-500">

                                <button @click="showRepeatPassword = !showRepeatPassword" dir="rtl" class="bg-white border border-slate-500 p-2 rounded-s-lg">
                                    <img v-if="showRepeatPassword == false" :src="eyeOpenSVG"  class=" w-5 "/>
                                    <img v-if="showRepeatPassword == true" :src="eyeCloseSVG"  class=" w-5 "/>
                                </button>
                            </div>
                            <button @click="changePassword" class="bg-gray-800 p-3 mt-4 rounded-lg text-white font-semibold">Ubah Password</button>
                        </div>
                        
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import eyeOpenSVG from '../assets/eyeIcon.svg'
import eyeCloseSVG from '../assets/eyeCloseIcon.svg'
import PostingService from '../service/PostingService'

export default {
    data(){
        return{
            showPassword: false,
            showRepeatPassword: false,
            newEmail: null,
            passBaru: null,
            passUlang: null,
            eyeOpenSVG,
            eyeCloseSVG
        }
    },
    methods: {
        async changeEmail(){
            try{
                const response = await PostingService.changeEmail({
                    newEmail: this.newEmail
                })
                alert(response.data.payload.message)
            }catch(error){
                alert(error.response.data.payload.message)
            }
        },
        async changePassword(){
            try{
                const response = await PostingService.changePassword({
                    passBaru: this.passBaru,
                    passUlang: this.passUlang 
                })
                alert(response.data.payload.message)
            }catch(error){
                alert(error.response.data.payload.message)
            }
        }
    }
}
</script>

<style>

</style>