<template>
<div>
    <!-- Register Form Container -->
    <div class="flex justify-center">
        <div class="flex flex-col my-6 rounded-lg w-9/12 bg-white-400 border border-gray-300 shadow-lg">
            <!-- Register Header -->
            <div>
                <h2 class="px-12 pt-11 font-bold text-2xl">Register</h2>
            </div>
            
            <div class="flex flex-col p-12">
                <!-- Start of username Input -->
                <div class="flex justify-between mb-1 text-sm">
                    <label for="email" class="block font-medium text-gray-900">Username</label>
                </div>
                <input type="text" name="username" @keyup.enter="register" v-model="username" placeholder="username" class="p-2.5 shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg mb-6"/>
                <!-- End of username Input -->

                <!-- Start of Email Input -->
                <div class="flex justify-between mb-1 text-sm">
                    <label for="email" class="block font-medium text-gray-900">Email</label>
                    <span>Already have an account? <router-link to="/login" class=" font-medium text-emerald-900">Log in</router-link></span>
                </div>
                <input type="email" name="email" @keyup.enter="register" v-model="email" placeholder="email" class="p-2.5 shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg mb-6"/>
                <!-- End of Email Input -->

                <!-- Start of Password Input -->
                <div class="flex justify-between mb-1 text-sm font-medium">
                    <label for="email" class="block text-gray-900">Password</label>
                    <div v-if="showPassword == false" class="flex space-x-0.5 hover:cursor-pointer" @click="showPassword = !showPassword">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-6"><path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" /> <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span class="">show</span>
                    </div>
                    <div v-else class="flex space-x-0.5 hover:cursor-pointer" @click="showPassword = !showPassword">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-6"><path stroke-linecap="round" stroke-linejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                        </svg>
                        <span class="">hide</span>
                    </div>
                </div>
                    <input v-if="showPassword == false" type="password" name="password" @keyup.enter="register"  v-model="password" placeholder="password" class="p-2.5 rounded-lg shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm mb-6"/>
                    <input v-else type="text" name="password" @keyup.enter="register"  v-model="password" placeholder="password" class="p-2.5 shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg mb-6"/>   
                <!-- End of Password Input -->

                <!-- Start of Repeat Password Input -->
                <div class="flex justify-between mb-1 text-sm font-medium">
                    <label for="passwordRepeat" class="block text-gray-900">Repeat Password</label>
                    <div v-if="showRepeatPassword == false" class="flex space-x-0.5 hover:cursor-pointer" @click="showRepeatPassword = !showRepeatPassword">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-6"><path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" /> <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span class="">show</span>
                    </div>
                    <div v-else class="flex space-x-0.5 hover:cursor-pointer" @click="showRepeatPassword = !showRepeatPassword">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-6"><path stroke-linecap="round" stroke-linejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                        </svg>
                        <span class="">hide</span>
                    </div>
                </div>
                    <input v-if="showRepeatPassword == false" type="password" name="passwordRepeat" @keyup.enter="register" v-model="passwordRepeat" placeholder="Repeat Password" class="p-2.5 rounded-lg shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm mb-6"/>
                    <input v-else type="text" name="password" @keyup.enter="register" v-model="passwordRepeat" placeholder="Repeat Password" class="p-2.5 shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg mb-6"/>   
                <!-- End of Repeat Password Input -->

                <!-- Start of Submit Input -->
                <div class="flex flex-col">
                    <button @click="register" class="grow p-2 rounded-xl shadow-sm bg-indigo-400 border border-indigo-900 text-white text-lg font-roboto font-semibold">Register For Free</button>
                    <span class="mx-auto my-2 border-b-1">OR</span>
                    <button @click="register" class="grow p-2.5 rounded-xl shadow-sm bg-indigo-400 border border-indigo-900 text-white text-sm font-medium">Continue With Google</button>
                </div>
                <!-- End of Submit Input -->
                <div class="errorMsg" v-html="error" />
            </div>
        </div>
    </div>
</div>
</template>

<script>
import AuthenticationService from '@/service/AuthenticationService'
import {  v4 as uuidv4 } from 'uuid'
import { useRouter } from 'vue-router';

export default {
    data() {
        return {
            router: useRouter(),
            username: '',
            email: '',
            password: '',
            passwordRepeat: '',
            error: null,
            showPassword: false,
            showRepeatPassword: false,
        }
    },
    methods: {
        async register() {
            try {
                const userId = uuidv4()
                const dates = new Date()
                const createdAt = `${dates.getFullYear()}-${dates.getMonth()}-${dates.getDate()}`
                await AuthenticationService.register({
                    userId: userId,
                    createdAt: createdAt,
                    username: this.username,
                    email: this.email,
                    password: this.password,
                    passwordRepeat: this.passwordRepeat
                })
                alert("Register Sucessfully, Please Login")
                this.router.push('/')
            }catch (error){
                console.log(error)
                this.error = error.response.data.payload.message
                console.log(this.error)
                alert(this.error)
            }
        }
    }
}
</script> 
<!--
<style type="text/tailwindcss">
*{
    border: 1px solid red;
}
.errorMsg{
    color: red;
}

</style>-->